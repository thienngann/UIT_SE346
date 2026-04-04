import { createContext, useState, useEffect } from "react";
import { api } from "../api/api";

export const userContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [listUser, setListUser] = useState([]);
    const [listPost, setListPost] = useState([]);
    const [listComment, setListComment] = useState([]);

    const register = async (userData) => {
        setIsLoading(true);
        try {
            const result = await api.register(userData);
            return { success: true, data: result };
        } catch (e) {
            console.error("Context error (register): ", e);
            return { success: false, data: e };
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (userData) => {
        setIsLoading(true);
        try {
            const result = await api.login(userData);
            return { success: true, data: result };
        } catch (e) {
            console.error("Context error (login): ", e);
            return { success: false, data: e };
        } finally {
            setIsLoading(false);
        }
    };
    const getPost = async () => {
        setIsLoading(true);
        try {
            const result = await api.getPost();
            return { success: true, data: result };
        } catch (e) {
            console.error("Context error (getPost): ", e);
            return { success: false, data: e };
        } finally {
            setIsLoading(false);
        }        
    }

    const createPost = async (userData) => {
        setIsLoading(true);
        try {
            const result = await api.createPost(userData);
            return { success: true, data: result };
        } catch (e) {
            console.error("Context error (createPost): ", e);
            return { success: false, data: e };
        } finally {
            setIsLoading(false);
        }
    };

    const deletePost = async (postId, creator_email) => {
        setIsLoading(true);
        try {
            const result = await api.deletePost(postId, creator_email);
            return { success: true, data: result };
        } catch (e) {
            console.error("Context error (deletePost): ", e);
            return { success: false, data: e };
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <userContext.Provider value={{ user, setUser, register, login, getPost, createPost, deletePost }}>
            {children}
        </userContext.Provider>
    )
}

