import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  const hashedPassword = await bcrypt.hash('admin123', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      username: 'admin',
      password: hashedPassword,
      name: 'Admin User',
    },
  })

  console.log('Created admin user:', admin.email)

  const homepage = await prisma.page.upsert({
    where: { slug: 'home' },
    update: {},
    create: {
      title: 'Welcome to VibeBraco CMS',
      slug: 'home',
      content: '<h2>Welcome to VibeBraco!</h2><p>Your AI-built content management system with good vibes. Start creating amazing content in the admin panel.</p>',
      status: 'published',
      publishedAt: new Date(),
      authorId: admin.id,
    },
  })

  console.log('Created homepage:', homepage.slug)

  console.log('Seeding complete!')
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
