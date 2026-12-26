    // frontend/context/AuthContext.js
    import React, { createContext, useContext, useEffect, useState } from 'react';

    const AuthContext = createContext();

    export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser) {
            setUser(parsedUser);
        }
        }
    }, []);

    const auth = {
        user,
        setUser,
        setAuthStatus,
        login,
        logout,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={auth}>
        {children}
        </AuthContext.Provider>
    );
    };

    export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
    };

    export default AuthProvider;
