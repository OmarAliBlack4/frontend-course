import { getProducts } from "./api.js";
import { loadData, saveData } from "./storage.js";

const data = loadData({ products: [], salesTotal: 0 });

const list = document.querySelector("#productsList");
const search = document.querySelector("#search");
const filter = document.querySelector("#filter");
const total = document.querySelector("#salesTotal");
const message = document.querySelector("#message");
const form = document.querySelector("#productForm");
const statusText = document.querySelector("#status");
const retry = document.querySelector("#retry");

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function update(text) {
  saveData(data);
  message.textContent = text;
  renderProducts();
}

function sellProduct(product) {
  if (product.stock === 0) {
    return;
  }

  product.stock = product.stock - 1;
  data.salesTotal = data.salesTotal + product.price;
  update("Sold 1 " + product.name);
}

function deleteProduct(id) {
  data.products = data.products.filter((product) => product.id !== id);
  update("Product deleted");
}

function createCard(product) {
  const column = createElement("div", "", "col");
  const card = createElement("article", "", "product-card card h-100");

  const image = document.createElement("img");
  image.src = "images/" + product.image;
  image.alt = product.name;
  image.width = 120;
  image.height = 120;

  const sell = createElement("button", "Sell One Unit", "btn btn-success");
  sell.type = "button";
  sell.disabled = product.stock === 0;
  sell.addEventListener("click", () => sellProduct(product));

  const remove = createElement("button", "Delete", "btn btn-outline-danger mt-2");
  remove.type = "button";
  remove.addEventListener("click", () => deleteProduct(product.id));

  card.append(
    image,
    createElement("h3", product.name, ""),
    createElement("p", "Price: " + product.price + " EGP", ""),
    createElement("p", "Quantity: " + product.stock, ""),
    sell,
    remove
  );
  column.append(card);
  return column;
}

function getVisibleProducts() {
  const text = search.value.trim().toLowerCase();

  return data.products.filter((product) => {
    const matchesText = product.name.toLowerCase().includes(text);
    const matchesFilter =
      filter.value === "all" ||
      (filter.value === "available" && product.stock > 0) ||
      (filter.value === "low" && product.stock > 0 && product.stock <= 2);
    return matchesText && matchesFilter;
  });
}

function renderProducts() {
  total.textContent = data.salesTotal;
  list.textContent = "";

  for (const product of getVisibleProducts()) {
    list.append(createCard(product));
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();

  if (name.length < 2) {
    message.textContent = "Name is too short";
    return;
  }

  data.products.push({
    id: Date.now(),
    name,
    price: Number(document.querySelector("#price").value),
    stock: Number(document.querySelector("#stock").value),
    image: "rice.svg"
  });

  form.reset();
  update(name + " added");
});

async function loadProducts() {
  retry.hidden = true;
  statusText.textContent = "Loading...";

  try {
    data.products = await getProducts();
    saveData(data);
    statusText.textContent = data.products.length === 0 ? "No products yet" : "";
    renderProducts();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Could not load products";
    retry.hidden = false;
  }
}

retry.addEventListener("click", loadProducts);
search.addEventListener("input", renderProducts);
filter.addEventListener("change", renderProducts);

renderProducts();

if (data.products.length === 0) {
  loadProducts();
}
