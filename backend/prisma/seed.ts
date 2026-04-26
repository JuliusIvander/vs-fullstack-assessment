import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  PrismaClient,
  WorkingArrangement,
} from '../src/generated/prisma/client';
import { UserCreateManyInput } from '../src/generated/prisma/models';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const locations = await prisma.location.createManyAndReturn({
    data: [
      { name: 'New York' },
      { name: 'Los Angeles' },
      { name: 'Miami' },
      { name: 'Philadelphia' },
      { name: 'Houston' },
      { name: 'Atlanta' },
      { name: 'Washington' },
      { name: 'Boston' },
      { name: 'Phoenix' },
      { name: 'Seattle' },
      { name: 'San Francisco' },
      { name: 'Detroit' },
      { name: 'San Diego' },
      { name: 'Minneapolis' },
      { name: 'Tampa' },
      { name: 'Denver' },
      { name: 'Brooklyn' },
      { name: 'Queens' },
      { name: 'Riverside' },
      { name: 'Baltimore' },
    ],
    skipDuplicates: true,
  });
  const workingArrangements = Object.values(WorkingArrangement);

  // Password Default
  const saltOrRounds = process.env.SALT || 10;
  const hashed = await bcrypt.hash('SuperAdmin123', saltOrRounds);

  // Super Admin
  await prisma.user.create({
    data: {
      name: 'Super Admin',
      email: 'super@admin.com',
      password: hashed,
      role: 'ADMIN',
    },
  });

  const users: UserCreateManyInput[] = [];
  // 50 Reporters
  for (let i = 0; i < 50; i++) {
    const randomIndex = Math.floor(Math.random() * workingArrangements.length);
    users.push({
      name: `Reporter ${i + 1}`,
      email: `reporter-${i + 1}@work.com`,
      password: hashed,
      workingHourRate: Math.floor(Math.random() * 10000),
      workingArrangement: workingArrangements[randomIndex],
      locationId: locations[Math.floor(Math.random() * locations.length)].id,
      role: 'REPORTER',
    });
  }
  // 50 Editors
  for (let i = 0; i < 50; i++) {
    const randomIndex = Math.floor(Math.random() * workingArrangements.length);
    users.push({
      name: `Editor ${i + 1}`,
      email: `editor-${i + 1}@work.com`,
      password: hashed,
      workingHourRate: Math.floor(Math.random() * 10000),
      workingArrangement: workingArrangements[randomIndex],
      locationId: locations[Math.floor(Math.random() * locations.length)].id,
      role: 'EDITOR',
    });
  }
  await prisma.user.createMany({ data: users });
}
main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
