const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");

// Initialize cart from LocalStorage or empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allProducts = [];
let allCategories = [];

// Initialize page
async function init() {
    // Load products and categories
    allProducts = await loadProducts();
    allCategories = await loadCategories();
    
    // Populate category filter
    if (categoryFilter) {
        categoryFilter.innerHTML = allCategories.map(cat => 
            `<option value="${cat}">${cat}</option>`
        ).join('');
    }
    
    // Render products
    renderProducts(allProducts);
    updateCartCount();
}

// Render products
function renderProducts(productsToRender) {
    if (!productList) return;
    
    productList.innerHTML = "";
    
    if (productsToRender.length === 0) {
        productList.innerHTML = '<p class="no-products">No products found. Try a different search or category.</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        const div = document.createElement("div");
        div.className = "product-card";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300/CCCCCC/666666?text=No+Image'">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="category-badge">${product.category}</p>
                <p class="desc">${product.description}</p>
                <div class="rating-price">
                    <p class="rating">⭐ ${product.rating}</p>
                    <p class="price">₹${product.price.toLocaleString()}</p>
                </div>
                ${product.inStock ? `
                    <div class="actions">
                        <input type="number" min="1" value="1" id="qty-${product.id}" class="qty-input">
                        <button onclick="addToCart(${product.id})" class="add-btn">Add to Cart</button>
                    </div>
                ` : '<p class="out-of-stock">Out of Stock</p>'}
            </div>
        `;
        productList.appendChild(div);
    });
}

// Filter products
function filterProducts() {
    const category = categoryFilter ? categoryFilter.value : 'All';
    const search = searchInput ? searchInput.value.trim() : '';
    
    let filtered = allProducts;
    
    if (category && category !== 'All') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchLower) || 
            p.description.toLowerCase().includes(searchLower)
        );
    }
    
    renderProducts(filtered);
}

// Function to Add Item
function addToCart(id) {
    const qtyInput = document.getElementById(`qty-${id}`);
    const qty = parseInt(qtyInput ? qtyInput.value : 1);
    
    if (qty < 1) {
        alert("Quantity must be at least 1");
        return;
    }
    
    // Find the full product details
    const product = allProducts.find(p => p.id === id);
    
    if (!product) {
        alert("Product not found");
        return;
    }
    
    if (!product.inStock) {
        alert("This product is out of stock");
        return;
    }

    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        // Add new item with quantity
        cart.push({ ...product, quantity: qty });
    }

    // Save to Local Storage
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
    
    // Reset quantity input
    if (qtyInput) qtyInput.value = 1;
}

function updateCartCount() {
    // Sum up all quantities
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if(cartCount) cartCount.innerText = totalQty;
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Hide and remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Event listeners
if (categoryFilter) {
    categoryFilter.addEventListener('change', filterProducts);
}

if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}