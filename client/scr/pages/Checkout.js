            import { useState, useContext } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { CartContext } from '../context/CartContext.js';
    import { AuthContext } from '../context/AuthContext';
    import api from '../services/api';

    const Checkout = () => {
    const { cart, cartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [address, setAddress] = useState({
        fullName: '', address: '', city: '', postalCode: '', country: '', phone: ''
    });

    const handleChange = (e) => {
        setAddress(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
        const orderItems = cart.map(item => ({
            product: item._id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            image: item.image
        }));

        await api.post('/orders', {
            orderItems,
            shippingAddress: address,
            paymentMethod: 'COD'
        });

        clearCart();
        alert('Order placed successfully!');
        navigate('/');
        } catch (err) {
        alert(err.message);
        } finally {
        setLoading(false);
        }
    };

    if (cart.length === 0) {
        return <div className="container"><h2>Cart is empty</h2></div>;
    }

    const total = cartTotal + cartTotal * 0.1 + (cartTotal > 100 ? 0 : 10);

    return (
        <div className="checkout-page container">
        <h2>Checkout</h2>
        <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
            <h3>Shipping Address</h3>
            <input name="fullName" placeholder="Full Name" value={address.fullName} onChange={handleChange} required />
            <input name="address" placeholder="Address" value={address.address} onChange={handleChange} required />
            <input name="city" placeholder="City" value={address.city} onChange={handleChange} required />
            <input name="postalCode" placeholder="Postal Code" value={address.postalCode} onChange={handleChange} required />
            <input name="country" placeholder="Country" value={address.country} onChange={handleChange} required />
            <input name="phone" placeholder="Phone" value={address.phone} onChange={handleChange} required />
            </div>

            <div className="form-section">
            <h3>Order Total</h3>
            <p>Total: <strong>${total.toFixed(2)}</strong></p>
            <p>Payment: Cash on Delivery</p>
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Placing Order...' : 'Place Order'}
            </button>
        </form>
        </div>
    );
    };

    export default Checkout;
