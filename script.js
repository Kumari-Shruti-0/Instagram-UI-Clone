document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const usernameInput = document.getElementById("name");
  const passwordInput = document.getElementById("pass");
  const toggle = document.getElementById("togglePassword");

  toggle.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    toggle.textContent = isPassword ? "🙈" : "👁️"; 
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const loginId = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please sign up first.");
      return;
    }

    const isValid =
      (loginId === storedUser.emailOrPhone || loginId === storedUser.username) &&
      password === storedUser.password;

    if (isValid) {
      window.location.href = "home.html"; // Redirect on successful login
    } else {
      alert("Invalid username or password.");
    }
  });
});
