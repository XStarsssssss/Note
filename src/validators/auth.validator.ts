
import { z } from 'zod';

export const registerSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(150, 'Name must not exceed 150 characters'),

  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .max(191, 'Email must not exceed 191 characters')
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password is too long'),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .max(191, 'Email must not exceed 191 characters')
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(1, 'Password is required')
    .max(72, 'Password is too long'),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
