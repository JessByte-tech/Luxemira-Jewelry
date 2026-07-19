// ===============================
// LUXEMIRA SHOPPING CART
// ===============================

// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count on page load
updateCartCount();


// ===============================
// ADD TO CART
// ===============================

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const name = this.getAttribute("data-name");
        const price = parseFloat(this.getAttribute("data-price"));
        const image = this.getAttribute("data-image");

        if (!name || isNaN(price) || !image) {

            alert("Product information is missing.");
            console.log("Problem button:", this);

            return;
        }

        const product = {
            name: name,
            price: price,
            image: image
        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert(name + " added to cart!");

    });

});


// ===============================
// UPDATE CART COUNT
// ===============================

function updateCartCount() {

    const counter = document.getElementById("cart-count");

    if (counter) {

        counter.textContent = cart.length;

    }

}


// ===============================
// DISPLAY CART
// ===============================

const cartContainer = document.getElementById("cart-items");

if (cartContainer) {

    displayCart();

}


// ===============================
// DISPLAY FUNCTION
// ===============================

function displayCart() {

    cartContainer.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <h3>Your cart is empty.</h3>
            <p>Go to the Products page and add some jewelry.</p>
        `;

        const subtotalElement = document.getElementById("subtotal");
        const totalElement = document.getElementById("total");

        if (subtotalElement) subtotalElement.textContent = "₦0";
        if (totalElement) totalElement.textContent = "₦2,000";

        return;

    }

    cart.forEach((product, index) => {

        subtotal += product.price;

        cartContainer.innerHTML += `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-info">

                    <h3>${product.name}</h3>

                    <p>₦${product.price.toLocaleString()}</p>

                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;

    });

    const subtotalElement = document.getElementById("subtotal");
    const totalElement = document.getElementById("total");

    if (subtotalElement)
        subtotalElement.textContent = "₦" + subtotal.toLocaleString();

    if (totalElement)
        totalElement.textContent = "₦" + (subtotal + 2000).toLocaleString();

}


// ===============================
// REMOVE ITEM
// ===============================

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();

}


// ===============================
// SEARCH PRODUCTS
// ===============================

const search = document.getElementById("search");

if (search) {

    search.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


// ===============================
// CATEGORY FILTER
// ===============================

const filterButtons = document.querySelectorAll(".categories button");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const filter = this.dataset.filter;

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


// ===============================
// ORDER VIA WHATSAPP
// ===============================

const whatsappOrder = document.getElementById("whatsapp-order");

if (whatsappOrder) {

    whatsappOrder.addEventListener("click", function (e) {

        e.preventDefault();

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        let subtotal = 0;

        let message = "Hello LuxeMira! 👋%0A%0A";
        message += "I'd like to place an order.%0A%0A";
        message += "Items:%0A";

        cart.forEach(product => {

            subtotal += product.price;

            message +=
                "• " +
                product.name +
                " — ₦" +
                product.price.toLocaleString() +
                "%0A";

        });

        const delivery = 2000;
        const total = subtotal + delivery;

        message += "%0A";
        message += "Subtotal: ₦" + subtotal.toLocaleString() + "%0A";
        message += "Delivery: ₦2,000%0A";
        message += "Total: ₦" + total.toLocaleString() + "%0A%0A";
        message += "My Name:%0A";
        message += "Delivery Address:%0A%0A";
        message += "Thank you!";

        window.open(
            "https://wa.me/2348152728269?text=" + message,
            "_blank"
        );

    });

}


// ===============================
// PRODUCT WHATSAPP BUTTONS
// ===============================

const whatsappButtons = document.querySelectorAll(".whatsapp-btn");

whatsappButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const name = this.getAttribute("data-name");
        const price = this.getAttribute("data-price");

        const message =
`Hello LuxeMira! 👋

I'm interested in the ${name}.

Price: ₦${Number(price).toLocaleString()}.

Is it still available?

I'd like to know:

• Available colors/designs
• Delivery options
• Payment methods

Thank you!`;

        window.open(
            "https://wa.me/2348152728269?text=" + encodeURIComponent(message),
            "_blank"
        );

    });

});