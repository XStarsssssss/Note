
import { db } from '../config/database.js';

// Get All Active Grades
export async function getAllGrades() {
    const [rows] = await db.execute(
        `SELECT
            id,
            code,
            name,
            sort_order
         FROM grades
         WHERE is_active = 1
         ORDER BY sort_order ASC`
    );

    return rows;
}

// Get All Active Subjects
export async function getAllSubjects() {
    const [rows] = await db.execute(
        `SELECT
            id,
            code,
            name,
            sort_order
         FROM subjects
         WHERE is_active = 1
         ORDER BY sort_order ASC`
    );

    return rows;
}


export async function getCollectionsByGradeAndSubject(
    gradeId: number,
    subjectId: number
) {
    const [rows] = await db.execute(
        `SELECT
            nc.id,
            nc.title,
            nc.description,
            nc.created_at
         FROM note_collections AS nc
         INNER JOIN admin_assignments AS aa
            ON nc.assignment_id = aa.id
         WHERE
            aa.grade_id = ?
            AND aa.subject_id = ?
            AND nc.is_active = 1
         ORDER BY nc.created_at DESC`,
        [gradeId, subjectId]
    );

    return rows;
}

