    const Order = require('../models/Order');
    const { calcPrices } = require('../utils/helpers');

    // Create order
    exports.createOrder = async (req, res, next) => {
    try {
        const { orderItems, shippingAddress, paymentMethod } = req.body;

        if (!orderItems || orderItems.length === 0) {
        return res.status(400).json({ message: 'No items in order' });
        }

        const prices = calcPrices(orderItems);

        const order = await Order.create({
        user: req.user._id,
        orderItems,
        shippingAddress,
        paymentMethod,
        ...prices
        });

        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
    };

    // Get my orders
    exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        next(error);
    }
    };

    // Get order by ID
    exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
        return res.status(404).json({ message: 'Order not found' });
        }
        if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized' });
        }
        res.json(order);
    } catch (error) {
        next(error);
    }
    };

    // Get all orders (Admin)
    exports.getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({})
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        next(error);
    }
    };

    // Update order status
    exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) {
        return res.status(404).json({ message: 'Order not found' });
        }
        order.status = status;
        if (status === 'delivered') order.isDelivered = true;
        await order.save();
        res.json(order);
    } catch (error) {
        next(error);
    }
    };
