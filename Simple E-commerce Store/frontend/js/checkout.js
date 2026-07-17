const form = document.getElementById("checkoutForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;

    const cartResponse = await fetch("http://localhost:5000/api/cart");
    const cartItems = await cartResponse.json();

    let total = 0;

    cartItems.forEach(item => {
        total += item.price * item.qty;
    });

    const order = {
        items: cartItems,
        totalAmount: total,
        address,
        phone
    };

    const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
    });

    const data = await response.json();

    alert(data.message);

    window.location.href = "index.html";

});