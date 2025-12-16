// Products will be loaded from API
let products = [];
let categories = [];

// Fetch products from API
async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        products = await response.json();
        return products;
    } catch (error) {
        console.error('Error loading products:', error);
        return [];
    }
}

// Fetch categories from API
async function loadCategories() {
    try {
        const response = await fetch('/api/categories');
        categories = await response.json();
        return categories;
    } catch (error) {
        console.error('Error loading categories:', error);
        return ['All'];
    }
}