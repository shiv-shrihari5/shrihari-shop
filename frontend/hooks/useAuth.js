    // frontend/hooks/useAuth.js
    import { useState, useEffect } from 'react';
    import { useRouter } from 'next/router';
    import { useAuth } from '../context/AuthContext';
    import { useCart } from '../context/CartContext';

    const useAuth = () => {
    const router = useRouter();
    const { user, setUser } = useAuth();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Check if user is authenticated
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser) {
            setUser(parsedUser);
            setIsAuthenticated(true);
        }
        }
    }, []);

    // Login function
    const login = async (email, password) => {
        try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const result = await response.json();
        if (result.success) {
            localStorage.setItem('user', JSON.stringify(result.user));
            setUser(result.user);
            setIsAuthenticated(true);
            router.push('/dashboard');
        } else {
            alert(result.error);
        }
        } catch (error) {
        alert('Failed to login');
        }
    };

    // Logout function
    const logout = async () => {
        try {
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
        router.push('/login');
        } catch (error) {
        alert('Failed to logout');
        }
    };

    // Register function
    const register = async (email, password, name) => {
        try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name }),
        });

        const result = await response.json();
        if (result.success) {
            localStorage.setItem('user', JSON.stringify(result.user));
            setUser(result.user);
            setIsAuthenticated(true);
            router.push('/dashboard');
        } else {
            alert(result.error);
        }
        } catch (error) {
        alert('Failed to register');
        }
    };

    return {
        user,
        isAuthenticated,
        login,
        logout,
        register,
    };
    };

    export default useAuth;
