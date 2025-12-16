const cartDiv = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const checkoutBtn = document.getElementById("checkout-btn");

// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
    if (!cartDiv) return;
    
    cartDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartDiv.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty.</p>
                <a href="index.html" class="back-to-shop-btn">Continue Shopping</a>
            </div>
        `;
        if (totalPriceEl) totalPriceEl.innerText = "";
        if (checkoutBtn) checkoutBtn.style.display = 'none';
        return;
    }

    if (checkoutBtn) checkoutBtn.style.display = 'block';

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100/CCCCCC/666666?text=No+Image'">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-category">${item.category || 'General'}</p>
                <p class="cart-item-price">₹${item.price.toLocaleString()} each</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${index}, -1)" class="qty-btn">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)" class="qty-btn">+</button>
                </div>
                <p class="cart-item-subtotal"><strong>₹${itemTotal.toLocaleString()}</strong></p>
                <button onclick="removeItem(${index})" class="remove-btn">Remove</button>
            </div>
        `;
        cartDiv.appendChild(cartItem);
    });

    if (totalPriceEl) {
        totalPriceEl.innerHTML = `
            <div class="total-summary">
                <p class="subtotal">Subtotal: ₹${total.toLocaleString()}</p>
                <p class="tax">Tax (18%): ₹${Math.round(total * 0.18).toLocaleString()}</p>
                <p class="grand-total">Total: ₹${(total + Math.round(total * 0.18)).toLocaleString()}</p>
            </div>
        `;
    }
}

function updateQuantity(index, change) {
    if (index < 0 || index >= cart.length) return;
    
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        removeItem(index);
    } else {
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    }
}

function removeItem(index) {
    if (confirm("Remove this item from cart?")) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    window.location.href = "checkout.html";
}

// Initial Run
renderCart();