import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

const SALT_ROUNDS = 10;

const users = [
  { id: 1, username: 'admin',    password: 'admin123' },
  { id: 2, username: 'testuser', password: 'password123' },
  { id: 3, username: 'viewer',   password: 'viewer456' },
];

async function seed() {
  const hashed = await Promise.all(
    users.map(async (u) => ({
      id: u.id,
      username: u.username,
      password: await bcrypt.hash(u.password, SALT_ROUNDS),
    }))
  );

  const dest = path.join(__dirname, '../data/users.json');
  fs.writeFileSync(dest, JSON.stringify(hashed, null, 2));
  console.log(`Seeded ${hashed.length} users to ${dest}`);
  users.forEach((u) => console.log(`  ${u.username} / ${u.password}`));
}

seed();
