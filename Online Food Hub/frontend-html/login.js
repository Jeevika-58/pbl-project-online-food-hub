const formTitle = document.getElementById("formTitle");
const authForm = document.getElementById("authForm");
const toggleText = document.getElementById("toggleText");
const toggleLink = document.getElementById("toggleLink");

let isLogin = true; // default is login mode

// Check if user already signed up before
let storedUsers = JSON.parse(localStorage.getItem("users")) || {};
if (Object.keys(storedUsers).length === 0) {
  // No users yet → force sign up mode
  isLogin = false;
  formTitle.textContent = "Sign Up";
  toggleText.innerHTML = `Already have an account? <a href="#" id="toggleLink">Login</a>`;
} else {
  // Users exist → default to login
  isLogin = true;
  formTitle.textContent = "Login";
  toggleText.innerHTML = `Don’t have an account? (Disabled after first signup)`;
  toggleLink.style.display = "none"; // disable signup link
}

// Handle form submit
authForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  storedUsers = JSON.parse(localStorage.getItem("users")) || {};

  if (isLogin) {
    // LOGIN
    if (storedUsers[username] && storedUsers[username] === password) {
      localStorage.setItem("loggedInUser", username);
      alert("Login successful!");
      window.location.href = "index.html"; 
    } else {
      alert("Invalid username or password!");
    }
  } else {
    // SIGN UP (only once)
    if (Object.keys(storedUsers).length > 0) {
      alert("Signup is disabled. Please login.");
      return;
    }

    if (storedUsers[username]) {
      alert("User already exists! Please login.");
    } else {
      storedUsers[username] = password;
      localStorage.setItem("users", JSON.stringify(storedUsers));
      localStorage.setItem("loggedInUser", username);

      alert("Sign up successful! Redirecting to homepage...");
      window.location.href = "index.html";
    }
  }
});
