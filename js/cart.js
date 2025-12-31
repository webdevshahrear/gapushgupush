// Cart Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart
    updateCartDisplay();
    
    // Load cart items
    loadCartItems();
});

// Cart data structure
const menuItems = {
    1: { id: 1, name: "Gapush Special Burger", price: 320, image: "burger.jpg", category: "burgers" },
    2: { id: 2, name: "Cold Coffee", price: 150, image: "coffee.jpg", category: "beverages" },
    3: { id: 3, name: "Chicken Chap", price: 280, image: "chicken-chap.jpg", category: "local" },
    4: { id: 4, name: "Chicken Cheese Sandwich", price: 240, image: "sandwich.jpg", category: "burgers" },
    5: { id: 5, name: "Beef BBQ Burger", price: 350, image: "beef-burger.jpg", category: "burgers" },
    6: { id: 6, name: "Crispy French Fries", price: 120, image: "fries.jpg", category: "snacks" },
    7: { id: 7, name: "Chicken Nuggets (8 pcs)", price: 180, image: "nuggets.jpg", category: "snacks" },
    8: { id: 8, name: "Beef Tehari", price: 220, image: "tehari.jpg", category: "local" },
    9: { id: 9, name: "Fresh Lemonade", price: 80, image: "lemonade.jpg", category: "beverages" }
};

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('gapushCart')) || [];
    const container = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (cart.length === 0) {
        // Show empty cart message
        container.innerHTML = `
            <div class="empty-cart text-center py-5">
                <div class="empty-cart-icon">
                    <i class="fas fa-shopping-cart"></i>
                </div>
                <h3>Your cart is empty</h3>
                <p class="text-muted mb-4">Add some delicious items from our menu</p>
                <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        checkoutBtn.style.display = 'none';
        updateSummary(0);
        return;
    }
    
    // Build cart items HTML
    let cartHTML = '<div class="cart-items-list">';
    let subtotal = 0;
    
    cart.forEach(cartItem => {
        const item = menuItems[cartItem.id];
        if (item) {
            const itemTotal = item.price * cartItem.quantity;
            subtotal += itemTotal;
            
            cartHTML += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="row align-items-center">
                        <div class="col-md-2">
                            <div class="cart-item-image">
                                <img src="images/${item.image}" alt="${item.name}" class="img-fluid">
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="cart-item-details">
                                <h5 class="cart-item-name">${item.name}</h5>
                                <p class="cart-item-category text-muted">${item.category}</p>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="cart-item-quantity">
                                <button class="quantity-btn minus" data-id="${item.id}">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <input type="number" class="quantity-input" value="${cartItem.quantity}" min="1" max="10" data-id="${item.id}">
                                <button class="quantity-btn plus" data-id="${item.id}">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-md-2">
                            <div class="cart-item-price">
                                ৳ <span class="item-total">${itemTotal}</span>
                            </div>
                        </div>
                        <div class="col-md-1">
                            <button class="cart-item-remove" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
    });
    
    cartHTML += '</div>';
    container.innerHTML = cartHTML;
    checkoutBtn.style.display = 'block';
    
    // Update summary
    updateSummary(subtotal);
    
    // Add event listeners
    addCartEventListeners();
}

function addCartEventListeners() {
    // Quantity minus buttons
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            updateCartQuantity(itemId, -1);
        });
    });
    
    // Quantity plus buttons
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            updateCartQuantity(itemId, 1);
        });
    });
    
    // Quantity inputs
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const itemId = this.getAttribute('data-id');
            const newQuantity = parseInt(this.value);
            if (newQuantity >= 1 && newQuantity <= 10) {
                updateCartQuantity(itemId, 0, newQuantity);
            }
        });
    });
    
    // Remove buttons
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            removeFromCart(itemId);
        });
    });
}

function updateCartQuantity(itemId, change, setQuantity = null) {
    let cart = JSON.parse(localStorage.getItem('gapushCart')) || [];
    const itemIndex = cart.findIndex(item => item.id == itemId);
    
    if (itemIndex !== -1) {
        if (setQuantity !== null) {
            cart[itemIndex].quantity = setQuantity;
        } else {
            cart[itemIndex].quantity += change;
        }
        
        // Remove if quantity is 0 or less
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        localStorage.setItem('gapushCart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
    }
}

function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('gapushCart')) || [];
    cart = cart.filter(item => item.id != itemId);
    localStorage.setItem('gapushCart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

function updateSummary(subtotal) {
    const delivery = subtotal > 500 ? 0 : 50;
    const tax = subtotal * 0.05;
    const total = subtotal + delivery + tax;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('delivery').textContent = delivery.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

// Save cart to localStorage before checkout
function saveCartForCheckout() {
    const cart = JSON.parse(localStorage.getItem('gapushCart')) || [];
    if (cart.length > 0) {
        const subtotal = calculateSubtotal();
        const delivery = subtotal > 500 ? 0 : 50;
        const tax = subtotal * 0.05;
        const total = subtotal + delivery + tax;
        
        const checkoutData = {
            cart: cart,
            subtotal: subtotal,
            delivery: delivery,
            tax: tax,
            total: total,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('gapushCheckout', JSON.stringify(checkoutData));
        return true;
    }
    return false;
}

function calculateSubtotal() {
    const cart = JSON.parse(localStorage.getItem('gapushCart')) || [];
    let subtotal = 0;
    
    cart.forEach(cartItem => {
        const item = menuItems[cartItem.id];
        if (item) {
            subtotal += item.price * cartItem.quantity;
        }
    });
    
    return subtotal;
}

// Handle checkout button
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (saveCartForCheckout()) {
                window.location.href = 'checkout.html';
            } else {
                alert('Your cart is empty. Please add items before checkout.');
            }
        });
    }
});