    const express = require('express');
    const app = express();

    // Built-in middleware (no need for cors, helmet, morgan)
    app.use(express.json());

    // Routes
    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/products', require('./routes/productRoutes'));
    app.use('/api/orders', require('./routes/orderRoutes'));

    // Test route
    app.get('/', (req, res) => {
    res.json({ message: 'Shopping API is running' });
    });

    // Error handler
    app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error'
    });
    });

    module.exports = app;
