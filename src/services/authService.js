import api from '../api/axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const login = async (email, password) => {
    try {
        const response = await api.post('/auth/login', { email, password });
        if (response.data.token) {
            await AsyncStorage.setItem('userToken', response.data.token);
            if (response.data.role) await AsyncStorage.setItem('userRole', response.data.role);
            if (response.data.userId) await AsyncStorage.setItem('userId', JSON.stringify(response.data.userId));
        }
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const googleLogin = async (email, name, googleId) => {
    try {
        const response = await api.post('/auth/google', { email, name, googleId });
        if (response.data.token) {
            await AsyncStorage.setItem('userToken', response.data.token);
            if (response.data.role) await AsyncStorage.setItem('userRole', response.data.role);
            if (response.data.userId) await AsyncStorage.setItem('userId', JSON.stringify(response.data.userId));
        }
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const register = async (name, email, password, adminSecret) => {
    try {
        const response = await api.post('/auth/register', { name, email, password, adminSecret });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userRole');
    await AsyncStorage.removeItem('userId');
};

const getToken = async () => {
    return await AsyncStorage.getItem('userToken');
};

const getUserRole = async () => {
    return await AsyncStorage.getItem('userRole');
};

export default {
    login,
    googleLogin,
    register,
    logout,
    getToken,
    getUserRole,
};
