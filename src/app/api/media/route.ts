import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { writeFile } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

// GET /api/media
export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const media = await prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        uploader: {
          select: { name: true, email: true }
        }
      }
    })

    return NextResponse.json({ success: true, data: media })
  } catch (error) {
    console.error('GET /api/media error:', error)
    return NextResponse.json({ error: 'Failed to fetch media' }, { status: 500 })
  }
}

// POST /api/media
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File
    const alt = formData.get('alt') as string | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.' }, { status: 400 })
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File too large (max 5MB)' }, { status: 400 })
    }

    // Generate unique filename
    const ext = file.name.split('.').pop()
    const filename = `${uuidv4()}-${Date.now()}.${ext}`
    const filepath = `/uploads/${filename}`

    // Save file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const absolutePath = join(process.cwd(), 'public', 'uploads', filename)
    await writeFile(absolutePath, buffer)

    // Create database record
    const media = await prisma.media.create({
      data: {
        filename: file.name,
        filepath,
        filesize: file.size,
        mimetype: file.type,
        alt: alt || null,
        uploadedBy: session.user.id
      }
    })

    return NextResponse.json({ success: true, data: media })
  } catch (error) {
    console.error('POST /api/media error:', error)
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
  }
}
