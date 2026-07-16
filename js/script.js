// ===============================
// LUXEMIRA SHOPPING CART
// ===============================

// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart number
updateCartCount();

// ===============================
// ADD TO CART
// ===============================

const buttons = document.querySelectorAll(".cart-btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        e.preventDefault();

        const product = {

            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image

        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert(product.name + " added to cart!");

    });

});

// ===============================
// UPDATE CART COUNT
// ===============================

function updateCartCount(){

    const counter = document.getElementById("cart-count");

    if(counter){

        counter.textContent = cart.length;

    }

}

// ===============================
// DISPLAY CART
// ===============================

const cartContainer = document.getElementById("cart-items");

if(cartContainer){

    displayCart();

}

// ===============================
// DISPLAY FUNCTION
// ===============================

function displayCart(){

    cartContainer.innerHTML = "";

    let subtotal = 0;

    if(cart.length === 0){

        cartContainer.innerHTML =

        `
        <h3>Your cart is empty.</h3>
        <p>Go to the Products page and add some jewelry.</p>
        `;

        document.getElementById("subtotal").textContent = "₦0";
        document.getElementById("total").textContent = "₦2,000";

        return;

    }

    cart.forEach((product,index)=>{

        subtotal += product.price;

        cartContainer.innerHTML +=

        `
        <div class="cart-item">

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-info">

                <h3>${product.name}</h3>

                <p>₦${product.price.toLocaleString()}</p>

                <button class="remove-btn"
                onclick="removeItem(${index})">

                Remove

                </button>

            </div>

        </div>

        `;

    });

    document.getElementById("subtotal").textContent =
    "₦" + subtotal.toLocaleString();

    document.getElementById("total").textContent =
    "₦" + (subtotal + 2000).toLocaleString();

}

// ===============================
// REMOVE ITEM
// ===============================

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCartCount();

    displayCart();

}

// ===============================
// SEARCH PRODUCTS
// ===============================

const search = document.getElementById("search");

if(search){

    search.addEventListener("keyup", function(){

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".card");

        cards.forEach(card=>{

            const title = card.querySelector("h3").textContent.toLowerCase();

            if(title.includes(value)){

                card.style.display="block";

            }

            else{

                card.style.display="none";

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

        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Highlight clicked button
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

const whatsappButton = document.getElementById("whatsapp-order");

if (whatsappButton) {

    whatsappButton.addEventListener("click", function (e) {

        e.preventDefault();

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        let message = "Hello LuxeMira! 👋%0A%0A";
        message += "I'd like to place an order.%0A%0A";
        message += "Items:%0A";

        let subtotal = 0;

        cart.forEach(product => {

            subtotal += product.price;

            message += "• " +
                product.name +
                " — ₦" +
                product.price.toLocaleString() +
                "%0A";

        });

        const delivery = 2000;
        const total = subtotal + delivery;

        message += "%0A";
        message += "Subtotal: ₦" + subtotal.toLocaleString() + "%0A";
        message += "Delivery: ₦" + delivery.toLocaleString() + "%0A";
        message += "Total: ₦" + total.toLocaleString() + "%0A%0A";
        message += "My Name:%0A";
        message += "Delivery Address:%0A%0A";
        message += "Thank you!";

        const phone = "2348152728269";

        window.open(

            "https://wa.me/" + phone + "?text=" + message,

            "_blank"

        );

    });

}

// ===============================
// PRODUCT WHATSAPP BUTTON
// ===============================

const whatsappButtons = document.querySelectorAll(".whatsapp-btn");

whatsappButtons.forEach(button => {

    button.addEventListener("click", function(e){

        e.preventDefault();

        const name = this.dataset.name;
        const price = this.dataset.price;

        let message =
        `Hello LuxeMira! 👋

I'm interested in the ${name}.

Price: ₦${Number(price).toLocaleString()}.

Is it still available?

I'd like to know:

• Available colors/designs
• Delivery options
• Payment methods

Thank you!`;

        const url =
        "https://wa.me/2348152728269?text=" +
        encodeURIComponent(message);

        window.open(url, "_blank");

    });

});