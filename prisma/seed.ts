import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs'

async function main() {
  const hashedPassword = await bcrypt.hash('DevProject_2026!', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {
      password: hashedPassword,
    },
    create: {
      email: 'admin@example.com',
      name: 'Admin',
      password: hashedPassword,
    },
  })

  console.log('Создан пользователь:', admin)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
