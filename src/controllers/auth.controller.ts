
import type { Request, Response, NextFunction } from 'express';

import {
  registerUser,
  loginUser,
} from '../services/auth.service.js';

import {
  registerSchema,
  loginSchema,
} from '../validators/auth.validator.js';

// Register Controller
export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).render('auth/register', {
        title: 'Register - G12 Study Hub',
        error: 'Please check your registration information.',
        full_name: req.body.full_name ?? '',
        email: req.body.email ?? '',
        layout: false,
      });
      return;
    }

    const userId = await registerUser(validation.data);

    req.session.regenerate((error) => {
      if (error) {
        next(error);
        return;
      }

      req.session.userId = userId;

      req.session.save((saveError) => {
        if (saveError) {
          next(saveError);
          return;
        }

        res.redirect('/dashboard');
      });
    });

  } catch (error) {
    if (
      error instanceof Error &&
      error.message === 'Email is already registered'
    ) {
      res.status(409).render('auth/register', {
        title: 'Register - G12 Study Hub',
        error: error.message,
        full_name: req.body.full_name ?? '',
        email: req.body.email ?? '',
        layout: false,
      });
      return;
    }

    next(error);
  }
}

// Login Controller
export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).render('auth/login', {
        title: 'Login - G12 Study Hub',
        error: 'Please enter a valid email and password.',
        email: req.body.email ?? '',
        layout: false,
      });
      return;
    }

    const user = await loginUser(validation.data);

    req.session.regenerate((error) => {
      if (error) {
        next(error);
        return;
      }

      req.session.userId = user.id;

      req.session.save((saveError) => {
        if (saveError) {
          next(saveError);
          return;
        }

        res.redirect('/dashboard');
      });
    });

  } catch (error) {
    if (
      error instanceof Error &&
      (
        error.message === 'Invalid email or password' ||
        error.message === 'Your account is inactive'
      )
    ) {
      res.status(401).render('auth/login', {
        title: 'Login - G12 Study Hub',
        error: error.message,
        email: req.body.email ?? '',
        layout: false,
      });
      return;
    }

    next(error);
  }
}

// Logout Controller
export function logout(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  req.session.destroy((error) => {
    if (error) {
      next(error);
      return;
    }

    res.clearCookie('g12studyhub.sid');
    res.redirect('/auth/login');
  });
}
