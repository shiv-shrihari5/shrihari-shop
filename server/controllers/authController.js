        const User = require('../models/User');
    const { generateToken, validateEmail } = require('../utils/helpers');

    // Register
    exports.register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Basic validation
        if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields required' });
        }
        if (!validateEmail(email)) {
        return res.status(400).json({ message: 'Invalid email' });
        }
        if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be 6+ chars' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({ name, email, password });

        res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
        });
    } catch (error) {
        next(error);
    }
    };

    // Login
    exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
        });
    } catch (error) {
        next(error);
    }
    };

    // Get me
    exports.getMe = async (req, res) => {
    res.json(req.user);
    };
        