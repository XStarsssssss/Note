
import {
    getAllGrades,
    getAllSubjects,
    getCollectionsByGradeAndSubject,
    getChaptersByCollection,
    getCollectionById,
    getNotesByChapter,
    getChapterById,
} from '../repositories/notes.repository.js';

// Get Browse Page Data
export async function getBrowsePageData() {
    const [grades, subjects] = await Promise.all([
        getAllGrades(),
        getAllSubjects(),
    ]);

    return {
        grades,
        subjects,
    };
}

// Get Collections
export async function getCollections(
    gradeId: number,
    subjectId: number
) {
    if (
        !Number.isInteger(gradeId) ||
        !Number.isInteger(subjectId) ||
        gradeId <= 0 ||
        subjectId <= 0
    ) {
        throw new Error('Invalid grade or subject ID');
    }

    return await getCollectionsByGradeAndSubject(
        gradeId,
        subjectId
    );
}

// Get Chapters
export async function getChapters(
    collectionId: number
) {
    if (
        !Number.isInteger(collectionId) ||
        collectionId <= 0
    ) {
        throw new Error('Invalid collection ID');
    }

    return await getChaptersByCollection(collectionId);
}


// Get Collection Detail
export async function getCollectionDetail(
    collectionId: number
) {
    if (
        !Number.isInteger(collectionId) ||
        collectionId <= 0
    ) {
        throw new Error('Invalid collection ID');
    }

    const collection = await getCollectionById(collectionId);

    if (!collection) {
        throw new Error('Collection not found');
    }

    return collection;
}

 // Get Notes
export async function getNotes(
    chapterId: number
) {
    if (
        !Number.isInteger(chapterId) ||
        chapterId <= 0
    ) {
        throw new Error('Invalid chapter ID');
    }

    return await getNotesByChapter(chapterId);
}

// Get Chapter Detail
export async function getChapterDetail(
    chapterId: number
) {
    if (
        !Number.isInteger(chapterId) ||
        chapterId <= 0
    ) {
        throw new Error('Invalid chapter ID');
    }

    const chapter = await getChapterById(chapterId);

    if (!chapter) {
        throw new Error('Chapter not found');
    }

    return chapter;
}




