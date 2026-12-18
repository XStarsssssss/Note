import { Router } from 'express';

import { requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', requireAuth, (req, res) => {
  res.status(200).render('student/dashboard', {
    title: 'Dashboard - G12 Study Hub',
    user: res.locals.user,
    layout: 'layouts/student-layout',
  });
});

export default router;