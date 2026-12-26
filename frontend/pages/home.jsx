    // frontend/pages/home.jsx
    import React from 'react';
    import { Link } from 'react-router-dom';
    import { useAuth } from '../hooks/useAuth';
    import { useState } from 'react';

    const Home = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { user } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
        <div className="container mx-auto px-4 py-6">
            <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                    src="https://via.placeholder.com/300x200"
                    alt="Product 1"
                    className="w-full h-64 object-cover"
                />
                <div className="p-4">
                    <h3 className="text-lg font-semibold">Product 1</h3>
                    <p className="text-gray-700 mb-2">Description of Product 1</p>
                    <p className="text-gray-700">Price: $49.99</p>
                    <div className="mt-4">
                    <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        Add to Cart
                    </button>
                    </div>
                </div>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                    src="https://via.placeholder.com/300x200"
                    alt="Product 2"
                    className="w-full h-64 object-cover"
                />
                <div className="p-4">
                    <h3 className="text-lg font-semibold">Product 2</h3>
                    <p className="text-gray-700 mb-2">Description of Product 2</p>
                    <p className="text-gray-700">Price: $49.99</p>
                    <div className="mt-4">
                    <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        Add to Cart
                    </button>
                    </div>
                </div>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                    src="https://via.placeholder.com/300x200"
                    alt="Product 3"
                    className="w-full h-64 object-cover"
                />
                <div className="p-4">
                    <h3 className="text-lg font-semibold">Product 3</h3>
                    <p className="text-gray-700 mb-2">Description of Product 3</p>
                    <p className="text-gray-700">Price: $49.99</p>
                    <div className="mt-4">
                    <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        Add to Cart
                    </button>
                    </div>
                </div>
                </div>
            </div>

            <div className="mt-12 text-center">
                <button
                onClick={() => setIsCartOpen(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
                >
                View Cart
                </button>
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default Home;
