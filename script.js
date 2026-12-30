const API_URL =  "http://localhost:3000/productlist";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// 1. Renders the list of products returned by the backend
function renderProducts(list) {
  productGrid.innerHTML = "";

  if (!list || list.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image_url}" alt="${product.name}">
      <span class="category">${product.category}</span>
      <h3>${product.name}</h3>
      <p class="price">₹${product.price}</p>
      <p class="stock">In stock: ${product.stock}</p>
      <button class="buy-btn" onclick="updateStock(${product.id}, ${product.stock - 1})">BUY</button>
    `;
    productGrid.appendChild(card);
  });
}

// 2. Fetches products from Express + SQLite with optional search/category filters
async function applyFilters() {
  const searchText = searchInput.value.trim();
  const selectedCategory = categoryFilter.value;

  const params = new URLSearchParams();
  if (searchText) params.append("search", searchText);
  if (selectedCategory) params.append("category", selectedCategory);

  try {
    const response = await fetch(`${API_URL}?${params.toString()}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    productGrid.innerHTML =
      "<p>Could not connect to the backend. Make sure <code>node server.js</code> is running.</p>";
  }
}

// 3. Sends a PATCH request to update stock in store.db (requires the PATCH route in server.js)
async function updateStock(id, newStock) {
  if (newStock < 0) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock: newStock })
    });

    if (!response.ok) {
      throw new Error(`Failed to update stock (status: ${response.status})`);
    }

    // Reload products from the database to reflect the updated stock
    applyFilters();
  } catch (error) {
    console.error("Error updating stock:", error);
  }
}

// 4. Re-fetch whenever the user types in search or changes category
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

// 5. Initial load when the page opens
applyFilters();