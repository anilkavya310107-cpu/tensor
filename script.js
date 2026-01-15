const inputEmail = document.querySelector('#email');
const inputText = document.querySelector('#username');
const inputPassword = document.querySelector('#password');
const inputConfirmPassword = document.querySelector('#confirm-password');
const loginBtn = document.querySelector('#login-btn');
const error = document.querySelector('#error-msg'); // FIXED ID

loginBtn.addEventListener("click", () => {
    const name = inputText.value.trim();
    const email = inputEmail.value.trim();
    const password = inputPassword.value.trim();
    const confirmPassword = inputConfirmPassword.value.trim();

    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        showError("All fields are required.");
        return;
    }

    if (password.length < 6) {
        showError("Password must be at least 6 characters long.");
        return;
    }

    if (password !== confirmPassword) {
        showError("Passwords do not match.");
        return;
    }

    localStorage.setItem("username", name);
    localStorage.setItem("email", email);

    error.style.color = "green";
    error.innerText = "Registration successful! Redirecting...";

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1200);
});

function showError(message) {
    error.style.color = "red";
    error.innerText = message;
}
