        // backend/routes/api.js
    // Get all products
    app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
    });

    // Create a new product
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

    // Get an order by ID
    app.get('/api/orders/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
        return res.status(404).json({ error: 'Order not found' });
        }
        res.json(order);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch order' });
    }
    });

    // Update order status
    app.put('/api/orders/:id', async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!order) {
        return res.status(404).json({ error: 'Order not found' });
        }
        res.json({ message: 'Order updated', order });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update order' });
    }
    });

    // Get order by user ID
    app.get('/api/orders/user/:id', async (req, res) => {
    try {
        const user = req.params.id;
        const orders = await Order.find({ userId: user }).limit(10);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
    });
