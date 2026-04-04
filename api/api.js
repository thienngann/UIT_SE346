import axios from 'axios';
const _api = axios.create({
    baseURL: 'http://blackntt.net:4321',
    basetime: 10000,
});

export const api = {
    register: async (userData) => {
        try {
            const response = await _api.post('/register', userData);
            return response.data;
        } catch (error) {
            console.error('Lỗi Register:', error.response?.data || error.message);
            throw error.response?.data;
        }
    },
    login: async (userData) => {
        try {
            const response = await _api.post('/login', null, {
                params: {
                    email: userData.email,
                    password: userData.password
                }
            });
            return response.data;
        } catch (error) {
            console.error('Lỗi login: ', error.response?.data || error.message);
            throw error.response?.data;
        }
    },
    getPost: async () => {
        try {
            const response = await _api.get('/posts');
            return response.data;
        } catch (error) {
            console.error('Lỗi getPost: ', error.response?.data || error.message)
            throw error.response?.data;
        }
    },
    createPost: async (userData) => {
        try {
            const response = await _api.post('/posts', userData);
            return response.data;
        } catch (error) {
            console.error('Lỗi createPost:', error.response?.data || error.message);
            throw error.response?.data;
        }
    },
    deletePost: async (postId, creator_email) => {
        try {
            const response = await _api.delete(`/posts/${postId}`, {
                params: {
                    email: creator_email
                }
            });
            return response.data;
        } catch (error) {
            console.error('Lỗi deletePost:', error.response?.data || error.message);
            throw error.response?.data;
        }
    }
}