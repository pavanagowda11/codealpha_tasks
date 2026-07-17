function viewDetails(id, name, price, image, description) {
    const product = {
        id,
        name,
        price,
        image,
        description
    };

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "product.html";
}

function toggleWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        alert("Removed from Wishlist");
    } else {
        wishlist.push(id);
        alert("Added to Wishlist");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}