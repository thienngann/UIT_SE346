//import SQLite from 'react-native-sqlite-storage';
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('myAppDB.db');
const userTable = 'Users';
const postTable = 'Posts';
const commentTable = 'Comments';

const initDB = async () => {
    await db.execAsync('PRAGMA foreign_keys = ON;');
};
initDB();

export const db_createUserTable = async () => {
    const createUserQuery = `CREATE TABLE IF NOT EXISTS ${userTable}(
            userId INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            password TEXT NOT NULL,
            urlAva TEXT NOT NULL,
            address TEXT,
            description TEXT
        );`;
    await db.execAsync(createUserQuery);
}

export const db_createPostTable = async () => {
    const createPostQuery = `CREATE TABLE IF NOT EXISTS ${postTable}(
            postId INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            userName TEXT NOT NULL,
            userUrlAva TEXT NOT NULL,
            time DATETIME DEFAULT (datetime('now', 'localtime')),
            content TEXT NOT NULL,
            urlImage TEXT,
            FOREIGN KEY (userId) REFERENCES ${userTable} (userId) 
                ON DELETE CASCADE 
                ON UPDATE CASCADE
        );`;

    await db.execAsync(createPostQuery);
}


export const db_createCommentTable = async () => {
    const createCommentQuery = `CREATE TABLE IF NOT EXISTS ${commentTable}(
            postId INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            userName TEXT NOT NULL,
            userUrlAva TEXT NOT NULL,
            time DATETIME DEFAULT (datetime('now', 'localtime')),
            content TEXT NOT NULL,
            urlImage TEXT,
            FOREIGN KEY (userId) REFERENCES ${userTable} (userId) 
                ON DELETE CASCADE 
                ON UPDATE CASCADE
        );`;

    await db.execAsync(createCommentQuery);
}

export const db_insertUserTable = async (data) => {
    const insertUserQuery =
        `INSERT INTO ${userTable}(name, email, password, urlAva) values ('${data.name}', '${data.email}', '${data.password}', '${data.urlAva}') `;
    await db.execAsync(insertUserQuery);
}
export const db_insertPostTable = async (data) => {
    const insertPostQuery =
        `INSERT INTO ${postTable}(userId, userName, userUrlAva,content, urlImage) values ('${data.userId}','${data.userName}','${data.userUrlAva}', '${data.content}', '${data.urlImage}')`;
    await db.execAsync(insertPostQuery);
}
export const db_insertCommentTable = async (data) => {
    const insertCommentQuery =
        `INSERT INTO ${commentTable}(postId, userId, userName, userUrlAva, content) values ('${data.postId}', '${data.userId}','${data.userName}','${data.userUrlAva}', '${data.content}')`;
    await db.execAsync(insertCommentQuery);
}
export const db_loadListPost = async () => {
    const result = await db.getAllAsync(`SELECT * FROM ${postTable}`);
    return result;
}
export const db_loadListComment = async (postId) => {
    const result = await db.getAllAsync(`SELECT * FROM ${commentTable} WHERE postId = ? ORDER BY time DESC`, [postId]);
    return result;
}

export const db_findUser = async (Email) => {
    const result = await db.getAllAsync(`SELECT * FROM ${userTable} WHERE email = '${Email}'`);
    return result;
};

export const db_updateUser = async (user) => {
    const updateUserQuery = `
            UPDATE ${userTable} 
            SET address = ?, 
                urlAva = ?, 
                description = ?
            WHERE email = ?
        `;
    try {
        await db.runAsync(updateUserQuery, [user.address || "",
        user.urlAva || "",
        user.description || "",
        user.email
        ]);
        console.log("Update user thành công!");
    } catch (error) {
        console.error("Lỗi Update:", error);
    }
}
export const db_updatePost = async (user) => {
    const updatePostQuery = `
                UPDATE ${postTable} 
                SET userUrlAva = ?            
                WHERE userId = ?
            `;
    try {
        await db.runAsync(updatePostQuery, [user.urlAva || "",
        user.userId
        ]);
        console.log("Update post thành công!");
    } catch (error) {
        console.error("Lỗi Update:", error);
    }
}

export const db_updateComment = async (user) => {
    const updateCommentQuery = `
                UPDATE ${commentTable} 
                SET userUrlAva = ?            
                WHERE userId = ?
            `;
    try {
        await db.runAsync(updateCommentQuery, [user.urlAva || "",
        user.userId
        ]);
        console.log("Update comment thành công!");
    } catch (error) {
        console.error("Lỗi Update:", error);
    }
}
