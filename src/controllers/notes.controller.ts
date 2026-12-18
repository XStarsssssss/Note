
import type { Request, Response, NextFunction } from 'express';

import {
    getBrowsePageData,
    getCollections,
} from '../services/notes.service.js';

// Browse Notes Page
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
