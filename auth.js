// ✅ Show login/logout link dynamically
function showAuthOption() {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    const authOption = document.getElementById("authOption");

    if (authOption) {
      authOption.innerHTML = user
        ? `<a href="#" onclick="logout()">Logout</a>`
        : `<a href="login.html">Login / Register</a>`;
    }
  }

  function logout() {
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out.");
    window.location.href = "login.html";
  }

  document.addEventListener("DOMContentLoaded", showAuthOption);

// ✅ Logout function
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("You have been logged out.");
  window.location.href = "login.html";
}

// ✅ Signup logic (no role)
function signup() {
  const username = document.getElementById("signupUsername")?.value.trim();
  const password = document.getElementById("signupPassword")?.value.trim();

  if (!username || !password) {
    alert("Please fill in all fields.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find(user => user.username === username);

  if (exists) {
    alert("Username already exists. Please choose another.");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! You can now log in.");
  window.location.href = "login.html";
}

// ✅ Login logic (no role)
function loginUser() {
  const username = document.getElementById("loginUsername")?.value.trim() ||
                   document.getElementById("username")?.value.trim();
  const password = document.getElementById("loginPassword")?.value.trim() ||
                   document.getElementById("password")?.value.trim();

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    alert("Invalid username or password.");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));
  window.location.href = "products.html"; // ✅ All users go to home.html
}

// ✅ Register logic (, with confirm password)
function registerUser() {
  const username = document.getElementById("username")?.value.trim();
  const password = document.getElementById("password")?.value.trim();
  const confirmPassword = document.getElementById("confirmPassword")?.value.trim();

  if (!username || !password || !confirmPassword) {
    alert("Please fill in all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  // Proceed with registration logic
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find(user => user.username === username);

  if (exists) {
    alert("Username already exists.");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful! You can now log in.");
  window.location.href = "login.html";
}

// ✅ Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  showAuthOption();

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      loginUser();
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      registerUser();
    });
  }
});

// ✅ About page contact logic
document.addEventListener("DOMContentLoaded", () => {
  const contactBox = document.getElementById("ownerContact");
  if (contactBox) {
    contactBox.innerHTML = `
      <h3>Owner Contact</h3>
      <p><strong>Name:</strong> Lesriya</p>
      <p><strong>Phone:</strong> +91-9876543210</p>
      <p><strong>Email:</strong> lesriya@example.com</p>
    `;
  }
});

function loginUser() {
  const username = document.getElementById("loginUsername")?.value.trim() ||
                   document.getElementById("username")?.value.trim();
  const password = document.getElementById("loginPassword")?.value.trim() ||
                   document.getElementById("password")?.value.trim();

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    const wantsToRegister = confirm("User not found or password incorrect. Would you like to register?");
    if (wantsToRegister) {
      window.location.href = "register.html";
    }
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // ✅ Redirect based on role
  if (user.role === "admin") {
    window.location.href = "admin.html"; // your admin dashboard
  } else {
    window.location.href = "products.html"; // customer homepage
  }
}