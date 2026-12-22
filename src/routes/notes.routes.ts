
import { Router } from 'express';

import {
    browseNotes,
    browseCollections,
    browseChapters,
    showCollectionChapters,
    browseChapterNotes,
} from '../controllers/notes.controller.js';

import {
    showChapterNotes,
} from '../controllers/notes.controller.js';

import { requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

// Browse Notes Page
router.get('/', requireAuth, browseNotes);

// Get Collections by Grade and Subject
router.get('/collections', requireAuth, browseCollections);

// Get Chapters by Collection
router.get(
    '/collections/:collectionId/chapters',
    requireAuth,
    browseChapters
);

// Collection Chapters Page
router.get(
    '/collections/:collectionId',
    requireAuth,
    showCollectionChapters
);

// Get Notes by Chapter
router.get(
    '/chapters/:chapterId/notes',
    requireAuth,
    browseChapterNotes
);
//Show note list when click chapter
router.get(
    '/chapters/:chapterId',
    requireAuth,
    showChapterNotes
);



export default router;
