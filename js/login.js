// Special password
const SECRET_PASSWORD = "10th march";

// Get login elements
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

// Handle login
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === SECRET_PASSWORD) {

        // Remember that the surprise has been unlocked
        sessionStorage.setItem("birthdayUnlocked", "true");

        // Redirect to birthday page
        window.location.href = "birthday.html";

    } else {

        // Show error message
        message.textContent = "Oops! That's not the right date. Try again ❤️";

        // Clear password field
        passwordInput.value = "";
        passwordInput.focus();
    }
});
