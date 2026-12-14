
import type { Request, Response, NextFunction } from 'express';

import { getAuthenticatedUser } from '../services/auth.service.js';

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.session.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
      return;
    }

    const user = await getAuthenticatedUser(userId);

    if (!user) {
      req.session.destroy((error) => {
        if (error) {
          next(error);
          return;
        }

        res.clearCookie('g12studyhub.sid');

        res.status(401).json({
          success: false,
          message: 'Please log in again',
        });
      });

      return;
    }

    res.locals.user = user;

    next();

  } catch (error) {
    next(error);
  }
}
