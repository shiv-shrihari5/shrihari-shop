    // backend/utils/jwt.js
    const jwt = require('jsonwebtoken');
    const secret = 'shrihari';

    const generateToken = (user) => {
    return jwt.sign({ user }, secret, { expiresIn: '1d' });
    };

    const verify = (token) => {
    try {
        return jwt.verify(token, secret);
    } catch (err) {
        return false;
    }
    };

    module.exports = {
    generateToken,
    verify,
    };

