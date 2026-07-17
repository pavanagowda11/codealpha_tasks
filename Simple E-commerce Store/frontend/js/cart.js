function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartBody = document.getElementById("cartBody");
    let grandTotal = document.getElementById("grandTotal");

    cartBody.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.qty;
        total += itemTotal;

        let row = `
        <tr>
            <td>${item.name}</td>
            <td><img src="${item.image}" width="60"></td>
            <td>₹${item.price}</td>
            <td>
                <button onclick="decreaseQty(${index})">-</button>
                ${item.qty}
                <button onclick="increaseQty(${index})">+</button>
            </td>
            <td>₹${itemTotal}</td>
            <td>
                <button onclick="removeItem(${index})">Remove</button>
            </td>
        </tr>
        `;

        cartBody.innerHTML += row;
    });

    grandTotal.innerText = "Total : ₹" + total;
}

function increaseQty(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].qty += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function decreaseQty(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart[index].qty > 1) {
        cart[index].qty -= 1;
    } else {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

window.onload = loadCart;