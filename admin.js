let uploadedImageBase64 = "";

// ✅ Access control
function checkAdminAccess() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user || user.role !== "admin") {
    alert("Access denied. Admins only.");
    window.location.href = "login.html";
  }
}

// ✅ Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("You have been logged out.");
  window.location.href = "login.html";
}

// ✅ Image preview
function setupImageUpload() {
  const imageInput = document.getElementById("productImageFile");
  if (!imageInput) return;

  imageInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file || !file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      uploadedImageBase64 = e.target.result;
      const preview = document.getElementById("imagePreview");
      preview.src = uploadedImageBase64;
      preview.style.display = "block";
    };
    reader.readAsDataURL(file);
  });
}

// ✅ Add product
function addProduct() {
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value.trim();
  const weight = document.getElementById("productWeight").value.trim();

  if (!name || !price || !weight || !uploadedImageBase64) {
    alert("Please fill in all fields and upload an image.");
    return;
  }

  const products = JSON.parse(localStorage.getItem("products")) || [];
  products.push({ name, price, weight, image: uploadedImageBase64 });
  localStorage.setItem("products", JSON.stringify(products));

  alert("Product added successfully!");
  resetForm();
  displayProducts();
}

// ✅ Reset form
function resetForm() {
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productWeight").value = "";
  document.getElementById("productImageFile").value = "";
  document.getElementById("imagePreview").style.display = "none";
  uploadedImageBase64 = "";
}

// ✅ Display products
function displayProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const tableBody = document.getElementById("productTableBody");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  if (products.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5">No products added yet.</td></tr>`;
    return;
  }

  products.forEach((product, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td>₹${product.price}</td>
      <td>${product.weight}</td>
      <td><img src="${product.image}" alt="${product.name}" style="width:80px; border-radius:6px;" /></td>
      <td><button onclick="deleteProduct(${index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });
}

// ✅ Delete product
function deleteProduct(index) {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}

// ✅ Initialize
document.addEventListener("DOMContentLoaded", () => {
  checkAdminAccess();
  setupImageUpload();
  displayProducts();

  const form = document.getElementById("productForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      addProduct();
    });
  }
});
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("You have been logged out.");
  window.location.href = "login.html";
}

function checkAdminAccess() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user || user.role !== "admin") {
    alert("Access denied. Admins only.");
    window.location.href = "login.html";
  } else {
    const greeting = document.getElementById("adminGreeting");
    if (greeting) {
      greeting.innerText = `Welcome, ${user.username}!`;
    }
  }
}

document.addEventListener("DOMContentLoaded", checkAdminAccess);

