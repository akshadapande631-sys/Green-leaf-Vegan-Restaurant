
// Vegan Restaurant Food Menu

const menuItems = [
    {
        id: 1,
        name: "Green Buddha Bowl",
        category: "Bowls",
        price: 220,
        emoji: "🥗",
        description: "Fresh vegetables, chickpeas and avocado."
    },
    {
        id: 2,
        name: "Rainbow Quinoa Bowl",
        category: "Bowls",
        price: 260,
        emoji: "🥑",
        description: "Healthy quinoa with colourful vegetables."
    },
    {
        id: 3,
        name: "Vegan Burger",
        category: "Mains",
        price: 190,
        emoji: "🍔",
        description: "Delicious plant-based burger."
    },
    {
        id: 4,
        name: "Vegan Pasta",
        category: "Mains",
        price: 240,
        emoji: "🍝",
        description: "Creamy dairy-free pasta."
    },
    {
        id: 5,
        name: "Mango Smoothie",
        category: "Drinks",
        price: 120,
        emoji: "🥭",
        description: "Fresh mango smoothie with oat milk."
    },
    {
        id: 6,
        name: "Green Juice",
        category: "Drinks",
        price: 100,
        emoji: "🥤",
        description: "Fresh cucumber, apple and mint juice."
    }
];

// Shopping cart
let cart = [];

// Display food menu
function showMenu(category = "All") {

    const menuList = document.getElementById("menu-list");

    menuList.innerHTML = "";

    let filteredItems = menuItems;

    if (category !== "All") {
        filteredItems = menuItems.filter(function(item) {
            return item.category === category;
        });
    }

    filteredItems.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-image">${item.emoji}</div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <span class="price">₹${item.price}</span>
            <button class="add-btn" onclick="addToCart(${item.id})">
                Add to Cart
            </button>
        `;

        menuList.appendChild(card);

    });
}

// Add food to shopping cart
function addToCart(id) {

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    showCart();
}

// Change quantity of food
function changeQuantity(id, amount) {

    const item = cart.find(function(product) {
        return product.id === id;
    });

    if (!item) {
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(function(product) {
            return product.id !== id;
        });

    }

    showCart();
}

// Display shopping cart
function showCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    let total = 0;

    let totalItems = 0;

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    } else {

        cartItems.innerHTML = "";

        cart.forEach(function(cartItem) {

            const product = menuItems.find(function(item) {
                return item.id === cartItem.id;
            });

            const itemTotal = product.price * cartItem.quantity;

            total += itemTotal;

            totalItems += cartItem.quantity;

            const row = document.createElement("div");

            row.className = "cart-row";

            row.innerHTML = `
                <span>${product.emoji} ${product.name} - ₹${itemTotal}</span>

                <div class="quantity-buttons">
                    <button onclick="changeQuantity(${product.id}, -1)">-</button>

                    ${cartItem.quantity}

                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                </div>
            `;

            cartItems.appendChild(row);

        });

    }

    cartCount.textContent = totalItems;

    cartTotal.textContent = "₹" + total;

}

// Filter food categories
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        showMenu(category);

    });

});

// Checkout button
document.getElementById("checkout-btn").addEventListener("click", function() {

    const message = document.getElementById("order-message");

    if (cart.length === 0) {

        message.textContent = "Please add food items to your cart first.";

    } else {

        message.textContent = "Thank you! Your order has been placed successfully.";

        cart = [];

        showCart();

    }

});

// Load website
showMenu();

showCart();
