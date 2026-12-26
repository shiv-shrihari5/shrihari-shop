    // Generate JWT Token
    const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
    };

    // Calculate order prices
    const calcPrices = (orderItems) => {
    const itemsPrice = orderItems.reduce(
        (acc, item) => acc + item.price * item.quantity, 0
    );
    const taxPrice = +(itemsPrice * 0.1).toFixed(2);
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const totalPrice = +(itemsPrice + taxPrice + shippingPrice).toFixed(2);
    
    return { itemsPrice, taxPrice, shippingPrice, totalPrice };
    };

    // Simple validation
    const validateEmail = (email) => {
    const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(email);
    };

    module.exports = { generateToken, calcPrices, validateEmail };
