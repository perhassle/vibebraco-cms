import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { createPageSchema } from '@/lib/validations'

// GET /api/pages - List all pages
export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const pages = await prisma.page.findMany({
      orderBy: { updatedAt: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        status: true,
        updatedAt: true,
        publishedAt: true,
        author: {
          select: { name: true, email: true }
        }
      }
    })

    return NextResponse.json({ success: true, data: pages })
  } catch (error) {
    console.error('GET /api/pages error:', error)
    return NextResponse.json({ error: 'Failed to fetch pages' }, { status: 500 })
  }
}

// POST /api/pages - Create page
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validated = createPageSchema.parse(body)

    const page = await prisma.page.create({
      data: {
        ...validated,
        authorId: session.user.id,
        publishedAt: validated.status === 'published' ? new Date() : null
      }
    })

    return NextResponse.json({ success: true, data: page })
  } catch (error: any) {
    console.error('POST /api/pages error:', error)
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create page' }, { status: 500 })
  }
}
