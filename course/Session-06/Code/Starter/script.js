const products = [
  { id: 1, name: "Rice", price: 45, stock: 8, image: "rice.svg" },
  { id: 2, name: "Milk", price: 35, stock: 3, image: "milk.svg" },
  { id: 3, name: "Juice", price: 30, stock: 5, image: "juice.svg" },
  { id: 4, name: "Pasta", price: 18, stock: 2, image: "pasta.svg" }
];

let salesTotal = 0;

// TODO 1: select the elements: list, search, filter, total, message

function createCard(product) {
  // TODO 2: create the column, card, image, title, price, quantity and button
  // TODO 3: listen to the button click and sell this product
}

function getVisibleProducts() {
  // TODO 4: filter by the search text and the selected option
  return products;
}

function renderProducts() {
  // TODO 5: clear the list and append a card for each visible product
}

// TODO 6: run renderProducts when the search or the filter changes
renderProducts();
