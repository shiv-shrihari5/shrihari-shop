    import { useState, useEffect } from 'react';
    import api from '../services/api';
    import ProductCard from '../components/ProductCard';

    const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get('/products?limit=8')
        .then(data => setProducts(data.products))
        .catch(err => console.error(err));
    }, []);

    return (
        <div className="home">
        <section className="hero">
            <div className="container">
            <h1>Welcome to ShopEase</h1>
            <p>Discover amazing products at unbeatable prices</p>
            <a href="/products" className="btn-primary">Shop Now</a>
            </div>
        </section>

        <section className="container">
            <h2 className="section-title">Featured Products</h2>
            <div className="products-grid">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
        </section>
        </div>
    );
    };

    export default Home;
