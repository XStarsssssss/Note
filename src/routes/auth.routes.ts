
import { Router } from 'express';

import {
  register,
  login,
  logout,
} from '../controllers/auth.controller.js';

const router = Router();

router.get('/login', (req, res) => {
  res.render('auth/login', {
    title: 'Login - G12 Study Hub',
    error: null,
    email: '',
    layout: false,
  });
});

router.get('/register', (req, res) => {
  res.render('auth/register', {
    title: 'Register - G12 Study Hub',
    error: null,
    full_name: '',
    email: '',
    layout: false,
  });
});

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

export default router;
