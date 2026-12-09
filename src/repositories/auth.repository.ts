
import { db } from '../config/database.js';
import type { User, CreateUserData } from '../models/user.model.js';

export async function findUserByEmail(
  email: string
): Promise<User | null> {
  const [rows] = await db.execute(
    'SELECT * FROM users WHERE email = ? LIMIT 1',
    [email]
  );

  const users = rows as User[];

  return users[0] ?? null;
}

export async function findUserById(
  id: number
): Promise<User | null> {
  const [rows] = await db.execute(
    'SELECT * FROM users WHERE id = ? LIMIT 1',
    [id]
  );

  const users = rows as User[];

  return users[0] ?? null;
}

export async function createUser(
  userData: CreateUserData
): Promise<number> {
  const [result] = await db.execute(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES (?, ?, ?, ?)`,
    [
      userData.full_name,
      userData.email,
      userData.password_hash,
      userData.role ?? 'student',
    ]
  );

  return (result as import('mysql2').ResultSetHeader).insertId;
}
