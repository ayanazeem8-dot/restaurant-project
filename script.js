let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name: name, price: price});
    total = total + price;
    document.getElementById("cart-count").innerText = cart.length;
    alert(name + " added to cart!");
}

function showCart() {
    document.getElementById("cart").style.display = "block";
    displayCart();
}

function closeCart() {
    document.getElementById("cart").style.display = "none";
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    for (let i = 0; i < cart.length; i++) {
        cartItems.innerHTML +=
            "<div class='cart-item'>" +
            "<span>" + cart[i].name + "</span>" +
            "<span>$" + cart[i].price + "</span>" +
            "</div>";
    }

    document.getElementById("total").innerText = total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for your order!\nTotal: $" + total);

    cart = [];
    total = 0;

    document.getElementById("cart-count").innerText = "0";
    document.getElementById("total").innerText = "0";

    displayCart();
}

function filterFood(category) {
    let foods = document.getElementsByClassName("food-card");

    for (let i = 0; i < foods.length; i++) {
        if (category === "all" || foods[i].classList.contains(category)) {
            foods[i].style.display = "block";
        } else {
            foods[i].style.display = "none";
        }
    }
}

document.getElementById("reservation-form").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let guests = document.getElementById("guests").value;

    alert(
        "Reservation Successful!\n\n" +
        "Name: " + name + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Guests: " + guests
    );

    document.getElementById("reservation-form").reset();
});
