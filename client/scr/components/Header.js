    import { Link, useNavigate } from 'react-router-dom';
    import { useContext } from 'react';
    import { AuthContext } from '../context/AuthContext';
    import { CartContext } from '../context/CartContext.js';

    const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartCount } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header">
        <div className="container header-inner">
            <Link to="/" className="logo">🛍️ ShopEase</Link>
            
            <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            </nav>

            <div className="actions">
            <Link to="/cart" className="cart-link">
                🛒
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            
            {user ? (
                <div className="user-menu">
                <span>{user.name}</span>
                <button onClick={handleLogout}>Logout</button>
                </div>
            ) : (
                <div className="auth-links">
                <Link to="/login">Login</Link>
                <Link to="/register">Sign Up</Link>
                </div>
            )}
            </div>
        </div>
        </header>
    );
    };

    export default Header;
