const checkoutForm = document.getElementById("checkout-form");
const orderItemsDiv = document.getElementById("order-items");
const orderTotalDiv = document.getElementById("order-total");
const orderSuccessModal = document.getElementById("order-success-modal");
const closeModal = document.querySelector(".close-modal");

// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render order summary
function renderOrderSummary() {
    if (cart.length === 0) {
        window.location.href = "cart.html";
        return;
    }
    
    let subtotal = 0;
    orderItemsDiv.innerHTML = "";
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const itemDiv = document.createElement("div");
        itemDiv.className = "order-item";
        itemDiv.innerHTML = `
            <div class="order-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity} × ₹${item.price.toLocaleString()}</p>
            </div>
            <p class="order-item-total">₹${itemTotal.toLocaleString()}</p>
        `;
        orderItemsDiv.appendChild(itemDiv);
    });
    
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + tax;
    
    orderTotalDiv.innerHTML = `
        <div class="order-total-breakdown">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>₹${subtotal.toLocaleString()}</span>
            </div>
            <div class="total-row">
                <span>Tax (18%):</span>
                <span>₹${tax.toLocaleString()}</span>
            </div>
            <div class="total-row grand-total-row">
                <span>Total:</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
        </div>
    `;
}

// Calculate totals
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + tax;
    return { subtotal, tax, total };
}

// Handle form submission
checkoutForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const formData = new FormData(checkoutForm);
    const customerInfo = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        pincode: formData.get("pincode"),
        paymentMethod: formData.get("payment")
    };
    
    const { total } = calculateTotals();
    
    // Create the order
    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                items: cart,
                customerInfo: customerInfo,
                total: total
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            alert("Error placing order: " + (data.error || "Unknown error"));
            return;
        }
        
        // Clear cart
        localStorage.removeItem("cart");
        
        // Show success modal
        document.getElementById("order-id-message").textContent = 
            `Your order ID is #${data.orderId}. Pay ₹${total.toLocaleString()} on delivery.`;
        orderSuccessModal.style.display = "block";
    } catch (error) {
        console.error("Error:", error);
        alert("Failed to place order. Please try again.");
    }
});

// Close modal
closeModal.addEventListener("click", () => {
    orderSuccessModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === orderSuccessModal) {
        orderSuccessModal.style.display = "none";
    }
});

// Initialize
renderOrderSummary();
