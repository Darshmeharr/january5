
const SECRET_PASSWORD = "love";

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredPassword = passwordInput.value.trim().toLowerCase();

    if (enteredPassword === SECRET_PASSWORD) {
        sessionStorage.setItem("birthdayUnlocked", "true");
        window.location.href = "./birthday.html";
    } else {
        message.textContent = "Wrong password! Try again ❤️";
        passwordInput.value = "";
        passwordInput.focus();
    }
});
