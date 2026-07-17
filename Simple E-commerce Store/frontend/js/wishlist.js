const container = document.getElementById("wishlistContainer");

async function loadWishlist() {

    const response = await fetch("http://localhost:5000/api/wishlist");

    const wishlist = await response.json();

    container.innerHTML = "";

    wishlist.forEach(item => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${item.image}">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

                <button onclick="removeWishlist('${item._id}')">
                    Remove
                </button>

            </div>
        `;

    });

}

async function removeWishlist(id){

    await fetch(`http://localhost:5000/api/wishlist/${id}`,{
        method:"DELETE"
    });

    loadWishlist();

}

loadWishlist();