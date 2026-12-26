    // backend/middleware.js
    const JWT = require('./utils/jwt');
    const { verify } = require('jsonwebtoken');
    const { User } = require('../models/User');
    const { Product } = require('../models/Product');
    const { Order } = require('../models/Order');
    const { Cart } = require('../models/Cart');

    const verifyToken = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        const decoded = JWT.verify(token, 'shrihari');
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Invalid token' });
    }
    };

    module.exports = verifyToken;
