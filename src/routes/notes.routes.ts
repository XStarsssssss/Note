
import { Router } from 'express';

import {
    browseNotes,
    browseCollections,
} from '../controllers/notes.controller.js';

import { requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

// Browse Notes Page
router.get('/', requireAuth, browseNotes);

// Get Collections by Grade and Subject
router.get('/collections', requireAuth, browseCollections);

export default router;
