import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [userToken, setUserToken] = useState(null);
    const [userRole, setUserRole] = useState(null);

    const isLoggedIn = async () => {
        try {
            setIsLoading(true);
            let userToken = await AsyncStorage.getItem('userToken');
            let userRole = await AsyncStorage.getItem('userRole');
            setUserToken(userToken);
            setUserRole(userRole);
            setIsLoading(false);
        } catch (e) {
            console.log(`isLogged in error ${e}`);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        isLoggedIn();
    }, []);

    const signIn = async (email, password) => {
        try {
            const data = await authService.login(email, password);
            setUserToken(data.token);
            setUserRole(data.role); // Ensure your login response returns role
            return data;
        } catch (error) {
            throw error;
        }
    };

    const signInWithGoogle = async () => {
        try {
            // 1. Firebase Auth
            const { signInWithPopup, auth, googleProvider } = await import('../config/firebaseConfig');
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            // 2. Backyard Sync
            console.log("Syncing with backend...");
            const data = await authService.googleLogin(user.email, user.displayName, user.uid);
            console.log("Backend response:", data);

            // 3. Update State
            console.log("Updating context state...");
            setUserToken(data.token);
            setUserRole(data.role);
            return data;
        } catch (error) {
            console.log("Google Sign In Error", error);
            throw error;
        }
    };

    const signUp = async (name, email, password, adminSecret) => {
        try {
            const data = await authService.register(name, email, password, adminSecret);
            // Optional: Auto-login after register? 
            // For now, we return data so UI can decide to redirect to login or auto-login
            // If we want auto-login:
            // setUserToken(data.token);
            // setUserRole(data.role);
            return data;
        } catch (error) {
            throw error;
        }
    };

    const signOut = async () => {
        try {
            await authService.logout();
        } catch (error) {
            console.log(`logout error`, error);
        } finally {
            setUserToken(null);
            setUserRole(null);
        }
    };

    return (
        <AuthContext.Provider value={{ signIn, signInWithGoogle, signOut, signUp, userToken, userRole, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
