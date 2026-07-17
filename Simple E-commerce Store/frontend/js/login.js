const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    console.log("All users:", users);

    let user = users.find(
        u => u.email.toLowerCase() === email && u.password === password
    );

    if (user) {
        alert("Login successful!");

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        window.location.href = "index.html";
    } else {
        alert("Invalid email or password");
    }
});