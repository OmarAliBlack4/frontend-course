const products = [
  { id: 1, name: "Rice", price: 45, stock: 8, image: "rice.svg" },
  { id: 2, name: "Milk", price: 35, stock: 3, image: "milk.svg" },
  { id: 3, name: "Juice", price: 30, stock: 5, image: "juice.svg" },
  { id: 4, name: "Pasta", price: 18, stock: 2, image: "pasta.svg" }
];

let salesTotal = 0;

const list = document.querySelector("#productsList");
const search = document.querySelector("#search");
const filter = document.querySelector("#filter");
const total = document.querySelector("#salesTotal");
const message = document.querySelector("#message");

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function sellProduct(product) {
  if (product.stock === 0) {
    return;
  }

  product.stock = product.stock - 1;
  salesTotal = salesTotal + product.price;
  total.textContent = salesTotal;
  message.textContent = "Sold 1 " + product.name;
  renderProducts();
}

function createCard(product) {
  const column = createElement("div", "", "col");
  const card = createElement("article", "", "product-card card h-100");

  const image = document.createElement("img");
  image.src = "images/" + product.image;
  image.alt = product.name;
  image.width = 120;
  image.height = 120;

  const title = createElement("h3", product.name, "");
  const price = createElement("p", "Price: " + product.price + " EGP", "");
  const stock = createElement("p", "Quantity: " + product.stock, "");

  const button = createElement("button", "Sell One Unit", "btn btn-success");
  button.type = "button";
  button.disabled = product.stock === 0;
  button.addEventListener("click", () => sellProduct(product));

  card.append(image, title, price, stock, button);
  column.append(card);
  return column;
}

function getVisibleProducts() {
  const text = search.value.trim().toLowerCase();

  return products.filter((product) => {
    const matchesText = product.name.toLowerCase().includes(text);
    const matchesFilter =
      filter.value === "all" ||
      (filter.value === "available" && product.stock > 0) ||
      (filter.value === "low" && product.stock > 0 && product.stock <= 2);
    return matchesText && matchesFilter;
  });
}

function renderProducts() {
  list.textContent = "";

  for (const product of getVisibleProducts()) {
    list.append(createCard(product));
  }
}

search.addEventListener("input", renderProducts);
filter.addEventListener("change", renderProducts);

renderProducts();
