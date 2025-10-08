// ✅ Default product list
const defaultProducts = [
  { name: "Basmati Rice", price: 1315, weight: "10Kgs", image: "image/Basmati.png" },
  { name: "Wada Kolam", price: 1050, weight: "25Kgs", image: "image/wada kolam.png" },
  { name: "Brown Rice", price: 850, weight: "25Kgs", image: "image/brown rice.png" },
  { name: "Indrayani", price: 1050, weight: "25Kgs", image: "image/Indrayani rice.png" },
  { name: "Sona-masoori", price: 1050, weight: "25Kgs", image: "image/sona-masoori.png" },
  { name: "Short grain", price: 1050, weight: "25Kgs", image: "image/short grain.png" },
  { name: "Red rice", price: 1050, weight: "25Kgs", image: "image/red rice.png" }
];

// ✅ Load products from localStorage or initialize defaults
function getProducts() {
  if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(defaultProducts));
  }
  return JSON.parse(localStorage.getItem("products"));
}

// ✅ Render product cards dynamically
function displayProducts() {
  const products = getProducts();
  const container = document.getElementById("productContainer");
  if (!container) return;

  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <p>Weight: ${product.weight}</p>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

// ✅ Add product to cart
function addToCart(productName) {
  const products = getProducts();
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.name === productName);
  if (!product) return;

  const existing = cart.find(item => item.productName === productName);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productName: product.name, price: product.price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart.`);
}

// ✅ Initialize on page load
document.addEventListener("DOMContentLoaded", displayProducts);