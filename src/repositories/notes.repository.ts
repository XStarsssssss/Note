import { RowDataPacket } from 'mysql2';
import { db } from '../config/database.js';


interface ChapterRow extends RowDataPacket {
    id: number;
    title: string;
    chapter_number: number;
    description: string | null;
    grade_name: string;
    subject_name: string;
}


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

// Get Published Chapters by Collection
export async function getChaptersByCollection(
    collectionId: number
) {
    const [rows] = await db.execute(
        `SELECT
            c.id,
            c.title,
            c.chapter_number,
            c.description,
            c.sort_order,
            c.created_at
         FROM chapters AS c
         INNER JOIN note_collections AS nc
            ON c.collection_id = nc.id
         WHERE
            c.collection_id = ?
            AND c.status = 'published'
            AND nc.is_active = 1
         ORDER BY
            c.sort_order ASC,
            c.chapter_number ASC`,
        [collectionId]
    );

    return rows;
}



interface CollectionRow extends RowDataPacket {
    id: number;
    title: string;
    description: string | null;
    grade_name: string;
    subject_name: string;
}

// Get Collection by ID
export async function getCollectionById(
    collectionId: number
): Promise<CollectionRow | null> {
    const [rows] = await db.execute<CollectionRow[]>(
        `SELECT
            nc.id,
            nc.title,
            nc.description,
            g.name AS grade_name,
            s.name AS subject_name
         FROM note_collections AS nc
         INNER JOIN admin_assignments AS aa
            ON nc.assignment_id = aa.id
         INNER JOIN grades AS g
            ON aa.grade_id = g.id
         INNER JOIN subjects AS s
            ON aa.subject_id = s.id
         WHERE
            nc.id = ?
            AND nc.is_active = 1
            AND g.is_active = 1
            AND s.is_active = 1
         LIMIT 1`,
        [collectionId]
    );

    return rows[0] || null;
}

// Get Published Notes by Chapter
export async function getNotesByChapter(
    chapterId: number
) {
    const [rows] = await db.execute<RowDataPacket[]>(
        `SELECT
            n.id,
            n.title,
            n.description,
            n.sort_order,
            n.created_at
         FROM notes AS n
         INNER JOIN chapters AS c
            ON n.chapter_id = c.id
         INNER JOIN note_collections AS nc
            ON c.collection_id = nc.id
         WHERE
            n.chapter_id = ?
            AND n.status = 'published'
            AND c.status = 'published'
            AND nc.is_active = 1
         ORDER BY
            n.sort_order ASC,
            n.created_at ASC`,
        [chapterId]
    );

    return rows;
}

// Get Chapter by ID
export async function getChapterById(
    chapterId: number
): Promise<ChapterRow | null> {
    const [rows] = await db.execute<ChapterRow[]>(
        `SELECT
            c.id,
            c.title,
            c.chapter_number,
            c.description,
            g.name AS grade_name,
            s.name AS subject_name
         FROM chapters AS c
         INNER JOIN note_collections AS nc
            ON c.collection_id = nc.id
         INNER JOIN admin_assignments AS aa
            ON nc.assignment_id = aa.id
         INNER JOIN grades AS g
            ON aa.grade_id = g.id
         INNER JOIN subjects AS s
            ON aa.subject_id = s.id
         WHERE
            c.id = ?
            AND c.status = 'published'
            AND nc.is_active = 1
            AND g.is_active = 1
            AND s.is_active = 1
         LIMIT 1`,
        [chapterId]
    );

    return rows[0] || null;
}




