    // frontend/pages/user/login.jsx
    import React from 'react';
    import { useState } from 'react';
    import { Link } from 'react-router-dom';
    import { useAuth } from '../hooks/useAuth';
    import { useRouter } from 'next/router';

    const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async () => {
        try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const result = await response.json();
        if (result.success) {
            router.push('/dashboard');
        } else {
            setError(result.error);
        }
        } catch (err) {
        console.error('Login error:', err);
        setError('Failed to login');
        }
    };

    const handleRegister = async () => {
        try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name }),
        });

        const result = await response.json();
        if (result.success) {
            router.push('/dashboard');
        } else {
            setError(result.error);
        }
        } catch (err) {
        console.error('Register error:', err);
        setError('Failed to register');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Shrihari Shop</h1>
            <p className="text-gray-600 mb-6">Login to your account</p>
            <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
            </label>
            <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            </div>
            <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
            </label>
            <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            </div>
            {error && (
            <div className="mt-4 text-red-500">{error}</div>
            )}
            <button
            onClick={handleLogin}
            className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
            Login
            </button>
        </div>
        <div className="mt-8 text-center">
            <p className="text-gray-600">Don't have an account? <Link className="text-blue-600" to="/register">Register</Link></p>
        </div>
        </div>
    );
    };

    export default Login;
