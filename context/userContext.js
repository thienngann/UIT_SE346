import { createContext, useState, useEffect } from "react"; import AsyncStorage from '@react-native-async-storage/async-storage';

export const userContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [listUser, setListUser] = useState([]);

    useEffect(() => {
        const loadStoredData = async () => {
            try {
                const storedList = await AsyncStorage.getItem('list_user');
                if (storedList) setListUser(JSON.parse(storedList));
            }
            catch (e) {
                console.log("Lỗi khi load dữ liệu:", e);
            }
        }
        loadStoredData();

    }, []);

    useEffect(() => {
        const saveStoredData = async () => {
            try {
                await AsyncStorage.setItem('list_user', JSON.stringify(listUser));
            }
            catch (e) {
                console.log("Lỗi save: ", e);
            }
        };
        saveStoredData();
    }, [listUser]);

    return (
        <userContext.Provider value={{ user, setUser, listUser, setListUser }}>
            {children}
        </userContext.Provider>
    )
}

