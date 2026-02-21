import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Seed Users
  const passwordHash = await bcrypt.hash('password123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@aerosense.gov' },
    update: {},
    create: {
      email: 'admin@aerosense.gov',
      passwordHash,
      name: 'PCB Head Officer',
      role: 'ADMIN',
    },
  });

  const sub = await prisma.user.upsert({
    where: { email: 'subordinate@aerosense.gov' },
    update: {},
    create: {
      email: 'subordinate@aerosense.gov',
      passwordHash,
      name: 'Field Officer John',
      role: 'SUBORDINATE',
    },
  });

  // Seed Industries
  const ind1 = await prisma.industry.create({
    data: {
      name: 'Stark Chemical Plant',
      type: 'Chemical',
      latitude: 40.7128,
      longitude: -74.0060,
      limits: {
        create: {
          pm25: 60, pm10: 100, no2: 80, so2: 50, co: 4, co2: 1000, o3: 100, vocs: 30
        }
      }
    }
  });

  const ind2 = await prisma.industry.create({
    data: {
      name: 'Wayne Steel Works',
      type: 'Metallurgy',
      latitude: 41.8781,
      longitude: -87.6298,
      limits: {
        create: {
          pm25: 100, pm10: 150, no2: 120, so2: 80, co: 10, co2: 2000, o3: 150, vocs: 50
        }
      }
    }
  });

  console.log('Seeding completed successfuly.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
