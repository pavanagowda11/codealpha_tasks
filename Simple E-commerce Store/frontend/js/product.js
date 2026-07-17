const addCartBtn = document.getElementById("addCartBtn");

if(addCartBtn){

addCartBtn.addEventListener("click",async()=>{

const product=JSON.parse(localStorage.getItem("selectedProduct"));

const cartItem={

productId:product.id,
name:product.name,
price:product.price,
image:product.image,
qty:1

};

await fetch("http://localhost:5000/api/cart",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(cartItem)

});

alert("Product Added Successfully");

window.location.href="cart.html";

});

}