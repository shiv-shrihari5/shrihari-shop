    import { createContext, useState, useEffect } from 'react';

    export const CartContext = createContext();

    export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const stored = localStorage.getItem('cart');
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, qty = 1) => {
        setCart(prev => {
        const existing = prev.find(item => item._id === product._id);
        if (existing) {
            return prev.map(item =>
            item._id === product._id
                ? { ...item, quantity: item.quantity + qty }
                : item
            );
        }
        return [...prev, {
            _id: product._id,
            name: product.name,
            price: product.discountPrice || product.price,
            image: product.images[0],
            stock: product.stock,
            quantity: qty
        }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item._id !== id));
    };

    const updateQty = (id, qty) => {
        if (qty < 1) return;
        setCart(prev => prev.map(item =>
        item._id === id ? { ...item, quantity: qty } : item
        ));
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{
        cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal
        }}>
        {children}
        </CartContext.Provider>
    );
    };
