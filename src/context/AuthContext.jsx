import React, { useState, useEffect, createContext } from 'react';
import { storageController } from '../services/token';
import { userService } from "../services/users.js";
import { tokenExpired } from "../ultils/tokenExpired.js";
import Loading from '../components/Loading/Loading.jsx';

export const AuthContext = createContext();

export const AuthProvider = (props) => {
    const { children } = props;
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSession();
    }, []);

    const getSession = async () => {
        try {
            const token = await storageController.getToken();
            if (!token || tokenExpired(token)) {
                logout();
            } else {
                await login(token);
            }
        } catch (error) {
            console.error('Error during session check', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (token) => {
        try {
            await storageController.setToken(token);
            const response = await userService.getMe(token);
            if (Array.isArray(response) && response.length > 0) {
                setUser(response[0]);
            } else {
                setUser(response);
            }
        } catch (error) {
            console.error('Login error', error);
            setUser(null);
        }
    };

    const logout = async () => {
        await storageController.removeToken();
        setUser(null);
    };

    const updateUser = async (data) => {
        try {
            if (user && user._id) {
                const updatedUser = await userService.updateUser(data, user._id);
                setUser(updatedUser);
                return updatedUser;
            } else {
                throw new Error('User ID is not available');
            }
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const data = {
        user,
        login,
        logout,
        updateUser,
        loading
    };

    if (loading) return <Loading />;

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};
