const form = document.getElementById("signupForm");
const email = document.getElementById("email");
const emailError = document.getElementById("emailError");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const passwordError = document.getElementById("passwordError");

form.addEventListener("submit", function (e) {
  let valid = true;

  // ✅ Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    emailError.textContent = "Please enter a valid email address";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // ✅ Password match validation
  if (password.value !== confirmPassword.value) {
    passwordError.textContent = "Passwords do not match!";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  // stop form submission if invalid
  if (!valid) {
    e.preventDefault();
  }
});
