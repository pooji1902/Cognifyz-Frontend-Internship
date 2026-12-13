
document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword =
    document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");

    if (name === "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your name.";
    }

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.style.color = "red";
        message.innerHTML = "Please enter a valid email.";
    }

    else if (password.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must contain at least 6 characters.";
    }

    else if (password !== confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match.";
    }

    else {
        message.style.color = "green";
        message.innerHTML = "Registration successful!";
    }

});
