    // backend/server.js
    const express = require('express');
    const cors = require('cors');
    const mongoose = require('mongoose');
    const { createServer } = require('http');
    const { Server } = require('socket.io');
    const { JWT } = require('./utils/jwt');
    const { User } = require('../models/User');
    const { Product } = require('../models/Product');
    const { Order } = require('../models/Order');
    const { Cart } = require('../models/Cart');
    const { API } = require('../services/api.service');

    const app = express();
    const PORT = 5000;

    // Middleware
    app.use(cors());
    app.use(express.json());
    app.use(express.static('public'));

    // Database connection
    const db = mongoose.connect('mongodb://localhost:27017/shrihari', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    });

    // Connect to MongoDB
    async function connectDB() {
    try {
        await db;
        console.log('MongoDB Connected');
        return db;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
    }

    connectDB();

    // API Routes
    app.get('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
        }
        const user = await User.find({ email }).limit(1);
        if (!user) {
        return res.status(404).json({ error: 'User not found' });
        }
        const isValid = await JWT.verify(user, password);
        if (!isValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = JWT.sign(user, 'shrihari');
        res.status(200).json({ user, token });
    } catch (error) {
        console.error('Auth error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    });

    app.get('/api/auth/register', async (req, res) => {
    try {
        const { email, password, name } = req.body;
        if (!email || !password || !name) {
        return res.status(400).json({ error: 'All fields are required' });
        }
        const user = new User({
        email,
        password,
        name,
        });
        await user.save();
        const token = JWT.sign(user, 'shrihari');
        res.status(200).json({ user: user, token });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    });

    // API Routes for Products
    app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
    });

    app.post('/api/products', async (req, res) => {
    try {
        const { title, price, category } = req.body;
        if (!title || !price || !category) {
        return res.status(400).json({ error: 'All fields are required' });
        }
        const product = new Product({
        title,
        price,
        category,
        images: [],
        });
        await product.save();
        res.status(201).json({ message: 'Product created successfully', product });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create product' });
    }
    });

    // API Routes for Orders
    app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find({}).limit(10);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
    });

    app.post('/api/orders', async (req, res) => {
    try {
        const { order, user } = req.body;
        if (!order || !user) {
        return res.status(400).json({ error: 'All fields are required' });
        }
        const newOrder = new Order({
        order,
        user,
        });
        await newOrder.save();
        res.status(201).json({ message: 'Order created successfully', order });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create order' });
    }
    });

    // API Routes for Cart
    app.get('/api/cart', async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
        return res.status(401).json({ error: 'User not found' });
        }
        const cart = await Cart.find({ userId: user._id }).limit(10);
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch cart' });
    }
    });

    app.post('/api/cart', async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
        return res.status(401).json({ error: 'User not found' });
        }
        const { productId, quantity } = req.body;
        if (!productId || !quantity) {
        return res.status(400).json({ error: 'Product and quantity are required' });
        }
        const cart = await Cart.findOne({ userId: user._id });
        if (!cart) {
        cart = new Cart({
            userId: user._id,
        });
        }
        cart.products.push(productId);
        cart.quantity = quantity;
        await cart.save();
        res.status(200).json({ message: 'Item added to cart', cart });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add to cart' });
    }
    });

    // Error handling middleware
    app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong.' });
    });

    // Socket.io Server
    const io = new Server({
    cors: {
        origin: "*",
    },
    allowEIO: true,
    });

    // Real-time updates
    io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Send order update
    socket.on('order:update', (data) => {
        console.log('Order updated:', data);
    });

    // Send product update
    socket.on('product:update', (data) => {
        console.log('Product updated:', data);
    });

    // Send cart update
    socket.on('cart:update', (data) => {
        console.log('Cart updated:', data);
    });

    // Send user login
    socket.on('user:login', (data) => {
        console.log('User login:', data);
    });

    // Send user logout
    socket.on('user:logout', (data) => {
        console.log('User logout:', data);
    });
    });

