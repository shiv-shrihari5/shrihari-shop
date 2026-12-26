    import { Link } from 'react-router-dom';
    import { useContext } from 'react';
    import { CartContext } from '../context/CartContext.js';

    const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    const handleAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        alert('Added to cart!');
    };

    const price = product.discountPrice || product.price;
    const discount = product.discountPrice
        ? Math.round((1 - product.discountPrice / product.price) * 100)
        : 0;

    return (
        <Link to={`/products/${product._id}`} className="product-card">
        <div className="product-image">
            <img src={product.images[0]} alt={product.name} />
            {discount > 0 && <span className="badge-sale">-{discount}%</span>}
            {product.stock === 0 && <span className="badge-out">Out of Stock</span>}
        </div>
        <div className="product-info">
            <h3>{product.name}</h3>
            <p className="brand">{product.brand}</p>
            <div className="rating">⭐ {product.ratings.toFixed(1)} ({product.numReviews})</div>
            <div className="price">
            <span className="current">${price.toFixed(2)}</span>
            {discount > 0 && <span className="old">${product.price.toFixed(2)}</span>}
            </div>
            <button className="btn-add" onClick={handleAdd} disabled={product.stock === 0}>
            Add to Cart
            </button>
        </div>
        </Link>
    );
    };

    export default ProductCard;
