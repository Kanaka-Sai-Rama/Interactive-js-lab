/* ==========================================
   1. SHOPPING CART
========================================== */

let cart = [];

// Add food to cart
const addButtons = document.querySelectorAll(".addBtn");

addButtons.forEach(button => {

    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        document.getElementById("orderOutput").textContent = "";

        displayCart();
    });

});


// Display cart items
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    } else {

        cart.forEach((item, index) => {

            const div = document.createElement("div");

            div.className = "cart-item";

            div.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="cart-controls">
                    <button data-action="decrease" data-index="${index}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase" data-index="${index}">+</button>

                    <button class="remove-btn"
                        data-action="remove"
                        data-index="${index}">
                        Remove
                    </button>
                </div>
            `;

            cartItems.appendChild(div);

        });

    }

    calculateBill();
}


// Handle quantity and remove buttons
document.getElementById("cartItems").addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (!cart[index]) return;

    if (action === "increase") {
        cart[index].quantity++;
    }

    else if (action === "decrease") {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    else if (action === "remove") {
        cart.splice(index, 1);
    }

    displayCart();

});


// Calculate subtotal, discount and GST
function calculateBill() {

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    // 10% discount when subtotal is ₹300 or more
    let discount = subtotal >= 300 ? subtotal * 0.10 : 0;

    // GST is calculated after discount
    let gst = (subtotal - discount) * 0.05;

    let finalTotal = subtotal - discount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("finalTotal").textContent =
        "₹" + finalTotal.toFixed(2);

}


// Place Order
document.getElementById("placeOrderBtn").addEventListener("click", function() {

    const orderOutput = document.getElementById("orderOutput");

    if (cart.length === 0) {

        orderOutput.textContent =
            "Please add food items before placing an order.";

        showPopup(
            "Empty Cart",
            "Please add food items to your cart before placing an order."
        );

        return;
    }

    const total = document.getElementById("finalTotal").textContent;

    orderOutput.textContent =
        "Your order has been placed successfully! Thank you.";

    showPopup(
        "Order Successful!",
        "Your order has been placed successfully. Your total amount is " + total
    );

    cart = [];

    displayCart();

});


/* ==========================================
   2. FOOD SEARCH
========================================== */

const searchFood = document.getElementById("searchFood");

searchFood.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {

        const foodName = card.querySelector("h3").textContent.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});


/* ==========================================
   3. POPUP BOX FUNCTIONS
========================================== */

const popupOverlay = document.getElementById("popupOverlay");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
const closePopup = document.getElementById("closePopup");
const popupOk = document.getElementById("popupOk");


// Display popup
function showPopup(title, message) {

    popupTitle.textContent = title;
    popupMessage.textContent = message;

    popupOverlay.hidden = false;
}


// Close popup
function hidePopup() {

    popupOverlay.hidden = true;

}


// Close using X button
closePopup.addEventListener("click", hidePopup);


// Close using OK button
popupOk.addEventListener("click", hidePopup);


// Close when clicking outside the popup
popupOverlay.addEventListener("click", function(event) {

    if (event.target === popupOverlay) {
        hidePopup();
    }

});


// Close popup using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !popupOverlay.hidden) {
        hidePopup();
    }

});


/* ==========================================
   4. TYPEWRITER.JS - LIBRARY 1
========================================== */

const typingElement = document.getElementById("typed-text");

if (typingElement && window.Typewriter) {

    const typewriter = new Typewriter(typingElement, {
        loop: true,
        delay: 50,
        deleteSpeed: 30
    });

    typewriter
        .typeString("Fresh Food, Happy Moments!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Order Your Favourite Food!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Enjoy Delicious Meals!")
        .pauseFor(1500)
        .deleteAll()
        .start();

}


/* ==========================================
   5. PARTICLES.JS - LIBRARY 2
========================================== */

if (document.getElementById("particles-js") && window.particlesJS) {

    particlesJS("particles-js", {

        particles: {

            number: {
                value: 45
            },

            color: {
                value: "#ffffff"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5
            },

            size: {
                value: 3
            },

            line_linked: {
                enable: true,
                distance: 130,
                color: "#ffffff",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 2
            }

        },

        interactivity: {

            events: {

                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                }

            }

        },

        retina_detect: true

    });

}


/* ==========================================
   6. VANILLA TILT.JS - LIBRARY 3
========================================== */

if (window.VanillaTilt) {

    VanillaTilt.init(
        document.querySelectorAll(".food-card"),
        {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2
        }
    );

}


/* ==========================================
   7. AOS - LIBRARY 5
========================================== */

if (window.AOS) {

    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

}