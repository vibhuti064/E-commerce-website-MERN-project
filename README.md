# 🛍️ Tech Gadgets Store - E-commerce Website

A modern, fully functional e-commerce website for tech gadgets with a beautiful UI and complete backend API.

## Features

- 🎨 **Modern UI/UX** - Beautiful pastel green and pink design with smooth animations
- 🔍 **Product Search** - Search products by name or description
- 📂 **Category Filtering** - Filter products by category (Audio, Wearables, Accessories)
- 🛒 **Shopping Cart** - Add, update quantities, and remove items
- 💰 **Cash on Delivery** - Simple COD payment system
- 📦 **Order Management** - Backend API for processing orders
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: LocalStorage (cart), In-memory (orders)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
ecommerce-website/
├── server.js              # Express server with API endpoints
├── package.json           # Dependencies and scripts
├── public/
│   ├── index.html        # Main product listing page
│   ├── cart.html         # Shopping cart page
│   ├── checkout.html     # Checkout page
│   ├── script.js         # Product listing logic
│   ├── cart.js           # Cart management logic
│   ├── checkout.js       # Checkout form handling
│   ├── products.js       # Product data loading
│   └── style.css         # Modern styling
└── README.md             # This file
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products?category=Audio` - Filter by category
- `GET /api/products?search=headphones` - Search products
- `GET /api/products/:id` - Get single product

### Categories
- `GET /api/categories` - Get all categories

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (for admin)

## Usage

1. **Browse Products**: View all available tech gadgets on the homepage
2. **Search & Filter**: Use the search bar or category filter to find products
3. **Add to Cart**: Select quantity and click "Add to Cart"
4. **Manage Cart**: Update quantities or remove items from the cart page
5. **Checkout**: Fill in your shipping information and place an order
6. **Order Confirmation**: Receive order ID and confirmation message

## Product Categories

- **Audio**: Headphones, Speakers
- **Wearables**: Smart watches, Fitness trackers
- **Accessories**: Mouse, Keyboard, USB hubs, Webcams, Power banks

## Development

For development with auto-reload:
```bash
npm run dev
```

(Requires nodemon to be installed globally or as dev dependency)

## Notes

- Cart data is stored in browser's LocalStorage
- Orders are stored in server memory (reset on server restart)
- For production, consider using a database (MongoDB, PostgreSQL, etc.)
- Product images use placeholder URLs - replace with actual product images
- Payment method: Cash on Delivery (COD) only

## License

ISC

