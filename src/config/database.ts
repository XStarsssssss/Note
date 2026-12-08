
import mysql from 'mysql2/promise';
import { env } from './env.js';

export const db = mysql.createPool({
  socketPath: '/var/run/mysqld/mysqld.sock',
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
