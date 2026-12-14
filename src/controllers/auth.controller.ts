import type { Request , Response , NextFunction } from 'express';
import { registerUser , loginUser,} from '../services/auth.service.js';
import { registerSchema , loginSchema,} from '../validators/auth.validator.js';

export async function register(req: Request,res: Response,next: NextFunction): Promise<void> {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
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

        res.status(201).json({
          success: true,
          message: 'Registration successful',
          userId,
          redirectTo: '/dashboard',
        });
      });
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req: Request , res: Response , next: NextFunction): Promise<void>{
    try{
        const validation = loginSchema.safeParse(req.body);

        if(!validation.success){
            res.status(400).json({
                success: false,
                message: 'Validation failed',
                error: validation.error.flatten().fieldErrors,
            });
            return;
        }
        const user = await loginUser(validation.data);

        req.session.regenerate((error)=>{
            if(error){
                next(error);
                return;
            }

            req.session.userId = user.id;

            req.session.save((saveError)=>{
                if(saveError){
                    next(saveError);
                    return;
                }
                res.status(200).json({
                    success: true,
                    message: 'Login successful',
                    user,
                    redirectTo: '/dashboard',
                });
            });
        });
    } catch(error){
        next(error);
    }
}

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

    res.status(200).json({
      success: true,
      message: 'Logout successful',
      redirectTo: '/auth/login',
    });
  });
}

    