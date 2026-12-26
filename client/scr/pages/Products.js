    import { useState, useEffect } from 'react';
    import api from '../services/api';
    import ProductCard from '../components/ProductCard';

    const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '', minPrice: '', maxPrice: '', sort: 'newest', page: 1
    });
    const [pagination, setPagination] = useState({});

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([k, v]) => {
        if (v) params.append(k, v);
        });
        
        api.get(`/products?${params.toString()}`)
        .then(data => {
            setProducts(data.products);
            setPagination({ page: data.page, pages: data.pages });
        })
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }, [filters]);

    const change = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    return (
        <div className="products-page container">
        <aside className="filters">
            <h3>Filters</h3>
            
            <div className="filter-group">
            <label>Search</label>
            <input
                type="text"
                value={filters.search}
                onChange={e => change('search', e.target.value)}
                placeholder="Search..."
            />
            </div>

            <div className="filter-group">
            <label>Min Price</label>
            <input
                type="number"
                value={filters.minPrice}
                onChange={e => change('minPrice', e.target.value)}
            />
            </div>

            <div className="filter-group">
            <label>Max Price</label>
            <input
                type="number"
                value={filters.maxPrice}
                onChange={e => change('maxPrice', e.target.value)}
            />
            </div>

            <div className="filter-group">
            <label>Sort</label>
            <select value={filters.sort} onChange={e => change('sort', e.target.value)}>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
            </select>
            </div>
        </aside>

        <main>
            {loading ? (
            <p>Loading...</p>
            ) : products.length === 0 ? (
            <p>No products found</p>
            ) : (
            <>
                <div className="products-grid">
                {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>

                {pagination.pages > 1 && (
                <div className="pagination">
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                    <button
                        key={p}
                        className={p === filters.page ? 'active' : ''}
                        onClick={() => setFilters(prev => ({ ...prev, page: p }))}
                    >
                        {p}
                    </button>
                    ))}
                </div>
                )}
            </>
            )}
        </main>
        </div>
    );
    };

    export default Products;
