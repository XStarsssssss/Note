
import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test'])
    .default('development'),

  PORT: z.coerce.number().default(3000),

  DB_HOST: z.string().default('127.0.0.1'),
  DB_PORT: z.coerce.number().default(3306),
  DB_USER: z.string().default('studyhub_user'),
  DB_PASSWORD: z.string().default(''),
  DB_NAME: z.string().default('g12_study_hub'),

  SESSION_SECRET: z.string().min(32),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('Invalid Environment Variables:');
  console.error(result.error.format());
  process.exit(1);
}

export const env = result.data;
