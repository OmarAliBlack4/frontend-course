const output = document.querySelector("#output");

function load() {
  const response = await fetch("product.json");
  const products = response.json();

  output.textContent = products.length + " products";
}

load();
