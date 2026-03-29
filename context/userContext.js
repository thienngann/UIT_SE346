import { createContext, useState, useEffect } from "react";
import { db_createUserTable, db_createCommentTable, db_findUser, db_insertUserTable, db_insertPostTable, db_insertCommentTable, db_loadListPost, db_loadListComment, db_createPostTable, db_updateUser, db_updatePost, db_updateComment } from "../database/db-local";

export const userContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [listUser, setListUser] = useState([]);
    const [listPost, setListPost] = useState([]);
    const [listComment, setListComment] = useState([]);

    useEffect(() => {
        const initDB = async () => {
            await db_createUserTable();
            await db_createPostTable();
            await db_createCommentTable();
        }
        initDB();
    }, [])
    const addPost = async (newPost) => {
        try {
            await db_insertPostTable(newPost);
            // setListPost(prev => [...prev, newPost]);
        } catch (e) {
            console.log("Error: addPost" + e.message);
        }
    }

    const addUser = async (newUser) => {
        try {
            //  console.log("context", newUser)
            await db_insertUserTable(newUser);
            setListUser(prev => [...prev, newUser]);
        } catch (e) {
            console.log("Error: addUser" + e.message);
        }
    }

    const addComment = async (newComment) => {
        try {
            await db_insertCommentTable(newComment);
            // setListPost(prev => [...prev, newComment]);
        } catch (e) {
            console.log("Error: addComment" + e.message);
        }
    }

    const loadPost = async () => {
        try {
            const result = await db_loadListPost();
            if (result && result.length > 0) {
                //  console.log(result);
                return result;
            }
            return [];
            //setListUser(prev => [...prev, newUser]);
        } catch (e) {
            console.log("Error: getPost" + e.message);
        }
    }

    const loadComment = async (postId) => {
        try {
            const result = await db_loadListComment(postId);
            if (result && result.length > 0) {
                //  console.log(result);
                return result;
            }
            return [];
        } catch (e) {
            console.log("Error: getComment" + e.message);
        }
    }

    const getInforUser = async (emailInput) => {
        try {
            const result = await db_findUser(emailInput);
            //console.log(emailInput);
            if (result && result.length > 0) {
                // console.log(result);
                return result[0];
            }

            return null;
            //setListUser(prev => [...prev, newUser]);
        } catch (e) {
            console.log("Error: getUser" + e.message);
        }
    }

    const updateUser = async (user) => {
        try {
            await db_updateUser(user);
        } catch (e) {
            console.log("Error: updateUser " + e.message);
        }
    }

    const updatePost = async (user) => {
        try {
            await db_updatePost(user);
        } catch (e) {
            console.log("Error: updatePost " + e.message);
        }
    }

    const updateComment = async (user) => {
        try {
            await db_updateComment(user);
        } catch (e) {
            console.log("Error: updateComment " + e.message);
        }
    }


    return (
        <userContext.Provider value={{ user, listUser, listPost, listComment, setUser, setListUser, setListPost, setListComment, addUser, addComment, getInforUser, addPost, loadPost, loadComment, updateUser, updatePost, updateComment }}>
            {children}
        </userContext.Provider>
    )
}

