
import type { Request, Response, NextFunction } from 'express';

import {
    getBrowsePageData,
    getCollections,
    getChapters,
    getCollectionDetail,
    getNotes,
} from '../services/notes.service.js';

import {
    getChapterDetail,
} from '../services/notes.service.js';

// Browse Notes Page,
export async function browseNotes(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const data = await getBrowsePageData();

        res.status(200).render('student/browse', {
            title: 'Browse Notes - G12 Study Hub',
            grades: data.grades,
            subjects: data.subjects,
            collections: [],
            selectedGrade: '',
            selectedSubject: '',
            layout: 'layouts/student-layout',
        });
    } catch (error) {
        next(error);
    }
}

// Get Collections
export async function browseCollections(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const gradeId = Number(req.query.gradeId);
        const subjectId = Number(req.query.subjectId);

        const collections = await getCollections(
            gradeId,
            subjectId
        );

        res.status(200).json({
            success: true,
            collections,
        });
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Invalid grade or subject ID'
        ) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        next(error);
    }
}


// Get Chapters
export async function browseChapters(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const collectionId = Number(req.params.collectionId);

        const chapters = await getChapters(collectionId);

        res.status(200).json({
            success: true,
            chapters,
        });
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Invalid collection ID'
        ) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        next(error);
    }
}


// Collection Chapters Page
export async function showCollectionChapters(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const collectionId = Number(req.params.collectionId);

        const collection = await getCollectionDetail(collectionId);

        res.status(200).render('student/chapters', {
            title: `${collection.title} - G12 Study Hub`,
            collection,
            layout: 'layouts/student-layout',
        });
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Invalid collection ID'
        ) {
            res.status(400).send('Invalid collection ID');
            return;
        }

        if (
            error instanceof Error &&
            error.message === 'Collection not found'
        ) {
            res.status(404).send('Collection not found');
            return;
        }

        next(error);
    }
}

// Get Notes
export async function browseChapterNotes(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const chapterId = Number(req.params.chapterId);

        const notes = await getNotes(chapterId);

        res.status(200).json({
            success: true,
            notes,
        });
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Invalid chapter ID'
        ) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
            return;
        }

        next(error);
    }
}

// Show Chapter Notes Page
export async function showChapterNotes(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const chapterId = Number(req.params.chapterId);

        const chapter = await getChapterDetail(chapterId);

        res.render('student/notes', {
            title: `${chapter.title} - G12 Study Hub`,
            chapter,
            layout: 'layouts/student-layout'
        });

    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'Invalid chapter ID') {
                res.status(400).send('Invalid Chapter ID');
                return;
            }

            if (error.message === 'Chapter not found') {
                res.status(404).send('Chapter Not Found');
                return;
            }
        }

        next(error);
    }
}



