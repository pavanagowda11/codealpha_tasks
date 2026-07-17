const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // save user
    users.push({ name, email, password });

    localStorage.setItem("users", JSON.stringify(users));

    console.log("Users saved:", users);

    alert("Registration successful!");

    window.location.href = "login.html";
});