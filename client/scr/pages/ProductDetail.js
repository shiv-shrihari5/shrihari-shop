    import { useState, useEffect, useContext } from 'react';
    import { useParams, useNavigate } from 'react-router-dom';
    import api from '../services/api';
    import { CartContext } from '../context/CartContext.js';

    const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/products/${id}`)
        .then(setProduct)
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="container"><p>Loading...</p></div>;
    if (!product) return <div className="container"><p>Product not found</p></div>;

    const handleAdd = () => {
        addToCart(product, qty);
        alert('Added to cart!');
    };

    const handleBuy = () => {
        addToCart(product, qty);
        navigate('/checkout');
    };

    return (
        <div className="product-detail container">
        <div className="detail-grid">
            <div className="detail-image">
            <img src={product.images[0]} alt={product.name} />
            </div>
            <div className="detail-info">
            <h1>{product.name}</h1>
            <p className="brand">{product.brand}</p>
            <div className="rating">⭐ {product.ratings.toFixed(1)} ({product.numReviews} reviews)</div>
            <div className="price">
                <span className="current">${(product.discountPrice || product.price).toFixed(2)}</span>
                {product.discountPrice && <span className="old">${product.price.toFixed(2)}</span>}
            </div>
            <p className="description">{product.description}</p>
            <p className="stock">Stock: {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>
            
            <div className="qty-selector">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
            
            <div className="action-buttons">
                <button className="btn-primary" onClick={handleAdd} disabled={product.stock === 0}>
                Add to Cart
                </button>
                <button className="btn-secondary" onClick={handleBuy} disabled={product.stock === 0}>
                Buy Now
                </button>
            </div>
            </div>
        </div>

        {product.reviews.length > 0 && (
            <div className="reviews-section">
            <h2>Reviews</h2>
            {product.reviews.map((review, i) => (
                <div key={i} className="review">
                <strong>{review.name}</strong>
                <span>⭐ {review.rating}</span>
                <p>{review.comment}</p>
                </div>
            ))}
            </div>
        )}
        </div>
    );
    };

    export default ProductDetail;
