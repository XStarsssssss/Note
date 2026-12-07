
import { Router } from 'express';
import { db } from '../config/database.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'G12 Study Hub API is running!'
  });
});

router.get('/db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 AS result');

    res.json({
      success: true,
      message: 'MySQL connection successful!',
      data: rows
    });
  } catch (error) {
    console.error('Database Error:', error);

    res.status(500).json({
      success: false,
      message: 'MySQL connection failed!'
    });
  }
});

export default router;
