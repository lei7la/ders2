const productList = document.getElementById("product-list");

async function fetchProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    // Məhsulları kart kimi göstər
    productList.innerHTML = data.map(p => `
      <div class="card">
        <img src="${p.image}" alt="${p.title}">
        <h2>${p.title}</h2>
        <p class="category">${p.category}</p>
        <p class="price">$${p.price}</p>
      </div>
    `).join("");
  } catch (err) {
    productList.innerHTML = "<p>Xəta baş verdi: " + err.message + "</p>";
  }
}

fetchProducts();
