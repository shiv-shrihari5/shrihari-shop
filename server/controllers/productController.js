    const Product = require('../models/Product');

    // Get all products with filters
    exports.getProducts = async (req, res, next) => {
    try {
        const { search, category, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;
        
        const filter = {};
        if (search) filter.name = { $regex: search, $options: 'i' };
        if (category) filter.category = category;
        if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        let sortOption = { createdAt: -1 };
        if (sort === 'price-asc') sortOption = { price: 1 };
        if (sort === 'price-desc') sortOption = { price: -1 };
        if (sort === 'rating') sortOption = { ratings: -1 };

        const skip = (page - 1) * limit;
        const total = await Product.countDocuments(filter);
        const products = await Product.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit));

        res.json({
        products,
        page: Number(page),
        pages: Math.ceil(total / limit),
        total
        });
    } catch (error) {
        next(error);
    }
    };

    // Get single product
    exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
        return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        next(error);
    }
    };

    // Create product
    exports.createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
    };

    // Update product
    exports.updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
        );
        if (!product) {
        return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        next(error);
    }
    };

    // Delete product
    exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
        return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted' });
    } catch (error) {
        next(error);
    }
    };

    // Add review
    exports.addReview = async (req, res, next) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);

        if (!product) {
        return res.status(404).json({ message: 'Product not found' });
        }

        const alreadyReviewed = product.reviews.find(
        r => r.user.toString() === req.user._id.toString()
        );
        if (alreadyReviewed) {
        return res.status(400).json({ message: 'Already reviewed' });
        }

        product.reviews.push({
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment
        });

        product.numReviews = product.reviews.length;
        product.ratings = product.reviews.reduce((acc, r) => r.rating + acc, 0) / product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Review added' });
    } catch (error) {
        next(error);
    }
    };
