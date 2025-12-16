const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory storage for orders (in production, use a database)
let orders = [];

// Product data
const products = [
    // Audio Products
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 2999,
        description: "Premium noise-cancelling headphones with 30-hour battery life",
        rating: 4.5,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 2,
        name: "Over-Ear Studio Headphones",
        price: 4499,
        description: "Professional studio headphones with crystal clear sound quality",
        rating: 4.7,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 3,
        name: "In-Ear Wireless Earbuds",
        price: 1999,
        description: "Compact true wireless earbuds with touch controls and charging case",
        rating: 4.4,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 4,
        name: "Portable Bluetooth Speaker",
        price: 2599,
        description: "360° surround sound with deep bass and waterproof design",
        rating: 4.3,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 5,
        name: "Mini Bluetooth Speaker",
        price: 1299,
        description: "Compact portable speaker with 12-hour battery and rich bass",
        rating: 4.2,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 6,
        name: "Gaming Headset with Mic",
        price: 3499,
        description: "7.1 surround sound gaming headset with noise-cancelling microphone",
        rating: 4.6,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop",
        inStock: true
    },
    
    // Wearables
    {
        id: 7,
        name: "Smart Fitness Watch",
        price: 12999,
        description: "Track your fitness, heart rate, and sleep with advanced sensors",
        rating: 4.7,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 8,
        name: "Smartwatch Pro",
        price: 15999,
        description: "Premium smartwatch with GPS, health monitoring, and 5-day battery",
        rating: 4.8,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 9,
        name: "Fitness Tracker Band",
        price: 2999,
        description: "Lightweight fitness tracker with heart rate monitor and sleep tracking",
        rating: 4.3,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 10,
        name: "Wireless Earbuds Pro",
        price: 5999,
        description: "Premium noise-cancelling earbuds with spatial audio and transparency mode",
        rating: 4.9,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    
    // Accessories
    {
        id: 11,
        name: "Wireless Mouse",
        price: 899,
        description: "Ergonomic design with precision tracking and long battery life",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 12,
        name: "Gaming Mouse RGB",
        price: 2499,
        description: "High-precision gaming mouse with RGB lighting and customizable buttons",
        rating: 4.7,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 13,
        name: "USB-C Hub",
        price: 1499,
        description: "7-in-1 multiport adapter with HDMI, USB 3.0, and SD card reader",
        rating: 4.6,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 14,
        name: "USB-C Hub Pro",
        price: 2999,
        description: "11-in-1 hub with 4K HDMI, USB-C PD, and multiple USB ports",
        rating: 4.8,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 15,
        name: "Mechanical Keyboard",
        price: 4999,
        description: "RGB backlit mechanical keyboard with blue switches",
        rating: 4.8,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 16,
        name: "Wireless Keyboard",
        price: 2999,
        description: "Sleek wireless keyboard with quiet keys and long battery life",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 17,
        name: "4K Webcam",
        price: 8999,
        description: "Ultra HD webcam with auto-focus and built-in microphone",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 18,
        name: "1080p HD Webcam",
        price: 3999,
        description: "Full HD webcam with privacy shutter and noise reduction",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 19,
        name: "Power Bank 20000mAh",
        price: 1999,
        description: "Fast charging power bank with dual USB ports and LED display",
        rating: 4.4,
        category: "Accessories",
        image: "https://via.placeholder.com/400/90EE90/FFFFFF?text=Power+Bank+20000mAh",
        inStock: true
    },
    {
        id: 20,
        name: "Power Bank 10000mAh",
        price: 1299,
        description: "Compact power bank with fast charging and Type-C port",
        rating: 4.3,
        category: "Accessories",
        image: "https://via.placeholder.com/400/FFB6C1/FFFFFF?text=Power+Bank+10000mAh",
        inStock: true
    },
    {
        id: 29,
        name: "Power Bank 30000mAh",
        price: 2999,
        description: "Ultra-high capacity power bank with wireless charging and digital display",
        rating: 4.6,
        category: "Accessories",
        image: "https://via.placeholder.com/400/98D8C8/FFFFFF?text=Power+Bank+30000mAh",
        inStock: true
    },
    {
        id: 21,
        name: "Wireless Charging Pad",
        price: 1499,
        description: "Fast wireless charging pad compatible with all Qi-enabled devices",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f5cf4d4?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 22,
        name: "Laptop Stand",
        price: 1999,
        description: "Adjustable aluminum laptop stand for better ergonomics",
        rating: 4.6,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 23,
        name: "Monitor Stand",
        price: 2499,
        description: "Dual monitor stand with cable management and height adjustment",
        rating: 4.7,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 24,
        name: "USB Flash Drive 128GB",
        price: 899,
        description: "High-speed USB 3.0 flash drive with metal casing",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 25,
        name: "External SSD 1TB",
        price: 6999,
        description: "Portable SSD with USB-C and fast transfer speeds up to 1050MB/s",
        rating: 4.8,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 26,
        name: "Laptop Cooling Pad",
        price: 1799,
        description: "USB-powered cooling pad with adjustable height and LED fans",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 27,
        name: "Cable Management Kit",
        price: 499,
        description: "Organize your cables with velcro straps and cable clips",
        rating: 4.3,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 28,
        name: "Phone Stand",
        price: 599,
        description: "Adjustable phone stand for desk use with 360° rotation",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&q=80",
        inStock: true
    },
    {
        id: 30,
        name: "Tablet Stand",
        price: 1299,
        description: "Adjustable tablet stand with multiple viewing angles",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 31,
        name: "USB-C Cable 2m",
        price: 399,
        description: "Fast charging USB-C cable with braided design",
        rating: 4.3,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 32,
        name: "Lightning Cable 1.5m",
        price: 599,
        description: "Apple-certified Lightning cable with MFi certification",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 33,
        name: "HDMI Cable 2m",
        price: 699,
        description: "High-speed HDMI 2.0 cable supporting 4K@60Hz",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 34,
        name: "USB-C to HDMI Adapter",
        price: 1299,
        description: "Compact adapter for connecting USB-C devices to HDMI displays",
        rating: 4.6,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 35,
        name: "Laptop Sleeve 15 inch",
        price: 1499,
        description: "Protective laptop sleeve with padding and handle",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 36,
        name: "Laptop Backpack",
        price: 2999,
        description: "Ergonomic laptop backpack with multiple compartments",
        rating: 4.7,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 37,
        name: "Screen Protector Set",
        price: 799,
        description: "Tempered glass screen protectors for phones and tablets",
        rating: 4.3,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 38,
        name: "Phone Case Clear",
        price: 499,
        description: "Transparent protective case with raised edges",
        rating: 4.2,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 39,
        name: "Bluetooth Adapter",
        price: 899,
        description: "USB Bluetooth adapter for PC and laptop",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 40,
        name: "WiFi Extender",
        price: 2499,
        description: "Dual-band WiFi extender with easy setup",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 41,
        name: "Ethernet Cable 5m",
        price: 399,
        description: "Cat6 Ethernet cable for high-speed internet",
        rating: 4.4,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 42,
        name: "USB Hub 4-Port",
        price: 999,
        description: "4-port USB 3.0 hub with individual power switches",
        rating: 4.5,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 43,
        name: "Microphone USB",
        price: 3499,
        description: "USB condenser microphone with pop filter",
        rating: 4.6,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 44,
        name: "Studio Monitor Speakers",
        price: 8999,
        description: "Pair of studio monitor speakers with balanced sound",
        rating: 4.7,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 45,
        name: "Soundbar 2.1",
        price: 5999,
        description: "2.1 channel soundbar with wireless subwoofer",
        rating: 4.6,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 46,
        name: "Smart Ring",
        price: 7999,
        description: "Fitness tracking smart ring with sleep monitoring",
        rating: 4.5,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 47,
        name: "VR Headset",
        price: 19999,
        description: "Virtual reality headset with motion tracking",
        rating: 4.8,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400&h=400&fit=crop",
        inStock: true
    },
    {
        id: 48,
        name: "Smart Glasses",
        price: 24999,
        description: "AR smart glasses with display and camera",
        rating: 4.6,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
        inStock: true
    }
];

// API Routes

// Get all products
app.get('/api/products', (req, res) => {
    const { category, search } = req.query;
    let filteredProducts = products;

    if (category && category !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchLower) || 
            p.description.toLowerCase().includes(searchLower)
        );
    }

    res.json(filteredProducts);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
});

// Get categories
app.get('/api/categories', (req, res) => {
    const categories = ['All', ...new Set(products.map(p => p.category))];
    res.json(categories);
});

// Create order
app.post('/api/orders', (req, res) => {
    const { items, customerInfo, total } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Cart is empty' });
    }

    if (!customerInfo || !customerInfo.name || !customerInfo.email || !customerInfo.address) {
        return res.status(400).json({ error: 'Customer information is required' });
    }

    const order = {
        id: orders.length + 1,
        items,
        customerInfo,
        total,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    orders.push(order);
    res.status(201).json({ success: true, orderId: order.id, order });
});

// Get orders (for admin purposes)
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// Create Razorpay order for payment
app.post('/api/create-payment-order', (req, res) => {
    const { amount, currency = 'INR', receipt } = req.body;
    
    if (!amount || amount <= 0) {
        return res.status(400).json({ error: 'Invalid amount' });
    }

    // For demo purposes, we'll create a mock order
    // In production, you would use Razorpay API here
    // const razorpay = require('razorpay');
    // const instance = new razorpay({
    //     key_id: 'YOUR_KEY_ID',
    //     key_secret: 'YOUR_KEY_SECRET'
    // });
    
    // For demo, return a mock order structure
    // In production, replace this with actual Razorpay API call
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    res.json({
        id: orderId,
        amount: amount * 100, // Razorpay expects amount in paise
        currency: currency,
        receipt: receipt || `receipt_${Date.now()}`,
        status: 'created'
    });
});

// Verify payment (webhook handler)
app.post('/api/verify-payment', (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
    
    // In production, verify the signature using Razorpay's crypto library
    // const crypto = require('crypto');
    // const text = razorpay_order_id + '|' + razorpay_payment_id;
    // const signature = crypto.createHmac('sha256', 'YOUR_KEY_SECRET')
    //     .update(text)
    //     .digest('hex');
    // const isValid = signature === razorpay_signature;
    
    // For demo, we'll accept all payments
    // Update the order status
    const order = orders.find(o => o.id === parseInt(orderId));
    if (order) {
        order.status = 'paid';
        order.paymentId = razorpay_payment_id;
        order.paidAt = new Date().toISOString();
    }
    
    res.json({ 
        success: true, 
        message: 'Payment verified successfully',
        orderId: orderId
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📦 ${products.length} products loaded`);
});