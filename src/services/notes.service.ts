
import {
    getAllGrades,
    getAllSubjects,
    getCollectionsByGradeAndSubject,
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
