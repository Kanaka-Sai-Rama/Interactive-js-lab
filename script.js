
// =====================================================
// RGUKT CAMPUS CANTEEN
// INTERACTIVE JAVASCRIPT LAB - TASK 03
// =====================================================


// =====================================================
// MODULE 1: VARIABLES AND SCOPE
// =====================================================

// Global scope
var collegeName = "RGUKT";
let studentName = "Student";
const canteenName = "RGUKT Campus Canteen";
const gst = 5;

let quantity = 2;
quantity = 3;

console.log("College:", collegeName);
console.log("Canteen:", canteenName);
console.log("Quantity:", quantity);


// Function scope
function display() {
    var message = "This is function scope";
    console.log(message);
}


// Block scope
function blockScopeDemo() {
    if (true) {
        let discount = 50;
        const blockMessage = "This is block scope";

        console.log(discount);
        console.log(blockMessage);
    }
}


// Lexical scope
function outerFunction() {
    let total = 500;

    function innerFunction() {
        console.log("Lexical Scope:", total);
    }

    innerFunction();
}


// Variables button
const scopeBtn = document.getElementById("scopeBtn");

if (scopeBtn) {
    scopeBtn.addEventListener("click", function() {

        display();
        blockScopeDemo();
        outerFunction();

        document.getElementById("scopeOutput").textContent =
            "var, let, const and Global, Function, Block and Lexical Scope demonstrated. Check Console.";
    });
}


// =====================================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// =====================================================


// Function declaration
function welcome() {
    return "Welcome to RGUKT Campus Canteen!";
}


// Function expression
const expressionFunction = function() {
    return "This is a Function Expression.";
};


// Arrow function
const arrowFunction = () => {
    return "This is an Arrow Function.";
};


// Anonymous function
const anonymousFunction = function() {
    return "This is an Anonymous Function.";
};


// IIFE
(function() {
    console.log("Canteen Application Initialized!");
})();


// Function with parameters
function greetStudent(name) {
    return "Hello " + name + "! Welcome to our canteen.";
}


// Function with return value
function calculateTotal(price, quantity) {
    return price * quantity;
}


// Display function results
function showFunctionOutput(message) {
    document.getElementById("functionOutput").textContent = message;
}


// Function declaration button
document.getElementById("declarationBtn")
    .addEventListener("click", function() {

        showFunctionOutput(welcome());

    });


// Function expression button
document.getElementById("expressionBtn")
    .addEventListener("click", function() {

        showFunctionOutput(expressionFunction());

    });


// Arrow function button
document.getElementById("arrowBtn")
    .addEventListener("click", function() {

        showFunctionOutput(arrowFunction());

    });


// Anonymous function button
document.getElementById("anonymousBtn")
    .addEventListener("click", function() {

        showFunctionOutput(anonymousFunction());

    });


// IIFE button
document.getElementById("iifeBtn")
    .addEventListener("click", function() {

        (function() {
            showFunctionOutput(
                "IIFE: Immediately Invoked Function Expression!"
            );
        })();

    });


// Parameters button
document.getElementById("parameterBtn")
    .addEventListener("click", function() {

        showFunctionOutput(greetStudent(studentName));

    });


// Return button
document.getElementById("returnBtn")
    .addEventListener("click", function() {

        let result = calculateTotal(100, 3);

        showFunctionOutput("Total Amount: ₹" + result);

    });


// =====================================================
// MODULE 3: JAVASCRIPT EVENTS
// =====================================================


// MOUSE EVENTS

const mouseBtn = document.getElementById("mouseBtn");
const mouseOutput = document.getElementById("mouseOutput");

mouseBtn.addEventListener("click", function() {
    mouseOutput.textContent = "Mouse Click Event!";
});

mouseBtn.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Double Click Event!";
});

mouseBtn.addEventListener("mouseover", function() {
    mouseOutput.textContent = "Mouse Over Event!";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseOutput.textContent = "Mouse Out Event!";
});

mouseBtn.addEventListener("mousedown", function() {
    console.log("Mouse Down Event");
});

mouseBtn.addEventListener("mouseup", function() {
    console.log("Mouse Up Event");
});

mouseBtn.addEventListener("mousemove", function() {
    console.log("Mouse Move Event");
});


// KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function(event) {

    keyboardOutput.textContent = "Key Down: " + event.key;

});

keyboardInput.addEventListener("keyup", function(event) {

    keyboardOutput.textContent = "Key Up: " + event.key;

});


// FORM EVENTS

const demoForm = document.getElementById("demoForm");
const eventInput = document.getElementById("eventInput");
const formOutput = document.getElementById("formOutput");


eventInput.addEventListener("input", function() {

    formOutput.textContent = "Input: " + this.value;

});

eventInput.addEventListener("change", function() {

    console.log("Change Event:", this.value);

});

eventInput.addEventListener("focus", function() {

    formOutput.textContent = "Input field focused.";

});

eventInput.addEventListener("blur", function() {

    formOutput.textContent = "Input field lost focus.";

});

demoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formOutput.textContent =
        "Form submitted successfully!";

});


// WINDOW AND DOCUMENT EVENTS

document.addEventListener("DOMContentLoaded", function() {

    console.log("DOM Content Loaded!");

});

window.addEventListener("load", function() {

    console.log("Website Fully Loaded!");

});

window.addEventListener("resize", function() {

    console.log("Window Resized!");

});

window.addEventListener("scroll", function() {

    console.log("Page Scrolled!");

});


// =====================================================
// MODULE 4: JAVASCRIPT EVENT TRIGGERS
// =====================================================


const triggerOutput = document.getElementById("triggerOutput");


// INLINE EVENT HANDLING

function showInlineMessage() {

    triggerOutput.textContent =
        "Inline Event Handling Executed Successfully!";

}


// DOM EVENT PROPERTY

const domBtn = document.getElementById("domBtn");

domBtn.onclick = function() {

    triggerOutput.textContent =
        "DOM Event Property Executed Successfully!";

};


// ADD EVENT LISTENER

const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {

    triggerOutput.textContent =
        "addEventListener Executed Successfully!";

}

listenerBtn.addEventListener("click", listenerMessage);


// REMOVE EVENT LISTENER

const removeListenerBtn =
    document.getElementById("removeListenerBtn");

removeListenerBtn.addEventListener("click", function() {

    listenerBtn.removeEventListener("click", listenerMessage);

    triggerOutput.textContent =
        "Event Listener Removed Successfully!";

});


// PROGRAMMATIC CLICK

const autoAddBtn = document.getElementById("autoAddBtn");

autoAddBtn.addEventListener("click", function() {

    const firstAddButton =
        document.querySelector(".addBtn");

    if (firstAddButton) {

        firstAddButton.click();

        triggerOutput.textContent =
            "Programmatic Click Executed!";

    }

});


// CUSTOM EVENT

const cartEventTarget =
    document.getElementById("cartEventTarget");

const customEventBtn =
    document.getElementById("customEventBtn");


cartEventTarget.addEventListener("cartUpdated", function(event) {

    triggerOutput.textContent = event.detail.message;

});


customEventBtn.addEventListener("click", function() {

    const customEvent = new CustomEvent("cartUpdated", {

        detail: {
            message: "Custom Event Executed Successfully!"
        }

    });

    cartEventTarget.dispatchEvent(customEvent);

});


// =====================================================
// MODULE 5: JAVASCRIPT POPUP BOXES
// =====================================================


// ALERT BOX

const alertBtn = document.getElementById("alertBtn");

alertBtn.addEventListener("click", function() {

    alert("Welcome to RGUKT Campus Canteen!");

});


// CONFIRM BOX

const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", function() {

    let result = confirm(
        "Do you want to continue?"
    );

    const popupOutput = document.getElementById("popupOutput");

    if (result) {

        popupOutput.textContent = "You selected OK!";

    } else {

        popupOutput.textContent = "You selected Cancel!";

    }

});


// PROMPT BOX

const promptBtn = document.getElementById("promptBtn");

promptBtn.addEventListener("click", function() {

    let name = prompt("Enter your name:");

    const popupOutput = document.getElementById("popupOutput");

    if (name && name.trim()) {

        popupOutput.textContent =
            "Welcome, " + name.trim() + "!";

    } else {

        popupOutput.textContent =
            "No name entered.";

    }

});


// =====================================================
// MODULE 6: CAMPUS CANTEEN SHOPPING CART
// =====================================================


// Shopping cart object
const shoppingCart = {};


// HTML elements
const cartItems = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");

const gstElement = document.getElementById("gst");

const discountElement = document.getElementById("discount");

const finalTotalElement = document.getElementById("finalTotal");

const placeOrderBtn = document.getElementById("placeOrderBtn");

const orderOutput = document.getElementById("orderOutput");


// FUNCTION DECLARATION: SUBTOTAL

function calculateSubtotal() {

    let subtotal = 0;

    for (const name in shoppingCart) {

        subtotal +=
            shoppingCart[name].price *
            shoppingCart[name].quantity;

    }

    return subtotal;

}


// FUNCTION EXPRESSION: GST

const calculateGST = function(amount) {

    return amount * gst / 100;

};


// ARROW FUNCTION: DISCOUNT

const calculateDiscount = (amount) => {

    return amount >= 300 ? amount * 0.10 : 0;

};


// ADD ITEM TO CART

function addItemToCart(name, price) {

    if (!name || !Number.isFinite(price) || price <= 0) {
        return;
    }

    if (shoppingCart[name]) {

        shoppingCart[name].quantity++;

    } else {

        shoppingCart[name] = {

            price: price,
            quantity: 1

        };

    }

    updateCart();

    console.log(name + " added to cart!");

}


// ADD TO CART BUTTONS

document.querySelectorAll(".addBtn").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = this.dataset.name;

        const price = Number(this.dataset.price);

        addItemToCart(name, price);

    });

});


// UPDATE CART

function updateCart() {

    cartItems.innerHTML = "";

    const names = Object.keys(shoppingCart);

    if (names.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    } else {

        names.forEach(function(name) {

            const item = shoppingCart[name];

            const itemElement = document.createElement("div");

            itemElement.className = "cart-item";


            const itemName = document.createElement("h4");

            itemName.textContent =
                name + " - ₹" + item.price +
                " × " + item.quantity;


            const decreaseBtn = document.createElement("button");

            decreaseBtn.textContent = "−";

            decreaseBtn.dataset.action = "decrease";

            decreaseBtn.dataset.name = name;


            const increaseBtn = document.createElement("button");

            increaseBtn.textContent = "+";

            increaseBtn.dataset.action = "increase";

            increaseBtn.dataset.name = name;


            const removeBtn = document.createElement("button");

            removeBtn.textContent = "Remove";

            removeBtn.className = "remove-btn";

            removeBtn.dataset.action = "remove";

            removeBtn.dataset.name = name;


            itemElement.append(
                itemName,
                decreaseBtn,
                increaseBtn,
                removeBtn
            );

            cartItems.appendChild(itemElement);

        });

    }

    calculateFinalBill();

}


// QUANTITY AND REMOVE BUTTONS

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const name = button.dataset.name;

    const action = button.dataset.action;

    if (!shoppingCart[name]) {
        return;
    }


    if (action === "increase") {

        shoppingCart[name].quantity++;

    } else if (action === "decrease") {

        shoppingCart[name].quantity--;

        if (shoppingCart[name].quantity <= 0) {

            delete shoppingCart[name];

        }

    } else if (action === "remove") {

        delete shoppingCart[name];

    }

    updateCart();

});


// CALCULATE FINAL BILL

function calculateFinalBill() {

    const subtotal = calculateSubtotal();

    const discount = calculateDiscount(subtotal);

    const taxableAmount = subtotal - discount;

    const gstAmount = calculateGST(taxableAmount);

    const finalTotal = taxableAmount + gstAmount;


    subtotalElement.textContent =
        "₹" + subtotal.toFixed(2);

    discountElement.textContent =
        "₹" + discount.toFixed(2);

    gstElement.textContent =
        "₹" + gstAmount.toFixed(2);

    finalTotalElement.textContent =
        "₹" + finalTotal.toFixed(2);

    return finalTotal;

}


// SEARCH FOOD ITEMS

const searchFood = document.getElementById("searchFood");

searchFood.addEventListener("input", function() {

    const searchText = this.value.toLowerCase().trim();

    document.querySelectorAll(".food-card").forEach(function(card) {

        const foodName = card.textContent.toLowerCase();

        card.style.display =
            foodName.includes(searchText) ? "" : "none";

    });

});


// PLACE ORDER

placeOrderBtn.addEventListener("click", function() {

    if (Object.keys(shoppingCart).length === 0) {

        alert("Your cart is empty! Please add food items.");

        return;

    }


    const customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {

        alert("Please enter a valid name.");

        return;

    }


    const total = calculateFinalBill();

    const result = confirm(

        "Hello " + customerName.trim() +
        "!\nYour final bill is ₹" + total.toFixed(2) +
        "\n\nDo you want to confirm your order?"

    );


    if (result) {

        alert(
            "Thank you " + customerName.trim() +
            "! Your order has been placed successfully."
        );

        orderOutput.textContent =
            "Order placed successfully! Thank you, " +
            customerName.trim() + ".";


        // Empty cart after successful order
        for (const name in shoppingCart) {

            delete shoppingCart[name];

        }

        updateCart();

    } else {

        alert("Your order has been cancelled.");

        orderOutput.textContent = "Order cancelled.";

    }

});


// =====================================================
// INITIALIZE WEBSITE
// =====================================================

updateCart();

console.log("RGUKT Campus Canteen Loaded Successfully!");
