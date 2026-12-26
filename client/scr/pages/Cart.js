    import { useContext } from 'react';
    import { Link, useNavigate } from 'react-router-dom';
    import { CartContext } from '../context/CartContext.js';
    import { AuthContext } from '../context/AuthContext';

    const Cart = () => {
    const { cart, removeFromCart, updateQty, cartTotal } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
        <div className="empty-cart container">
            <h2>Your cart is empty 🛒</h2>
            <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </div>
        );
    }

    const tax = cartTotal * 0.1;
    const shipping = cartTotal > 100 ? 0 : 10;
    const total = cartTotal + tax + shipping;

    const checkout = () => {
        if (!user) return navigate('/login');
        navigate('/checkout');
    };

    return (
        <div className="cart-page container">
        <h2>Shopping Cart</h2>
        <div className="cart-grid">
            <div className="cart-items">
            {cart.map(item => (
                <div key={item._id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">${item.price.toFixed(2)}</p>
                    <div className="qty">
                    <button onClick={() => updateQty(item._id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
                    </div>
                </div>
                <div className="item-actions">
                    <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
                    <button className="btn-remove" onClick={() => removeFromCart(item._id)}>Remove</button>
                </div>
                </div>
            ))}
            </div>

            <div className="cart-summary">
            <h3>Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
            <div className="summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <button className="btn-checkout" onClick={checkout}>Checkout</button>
            </div>
        </div>
        </div>
    );
    };

    export default Cart;
