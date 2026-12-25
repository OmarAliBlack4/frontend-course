const products = [
  { id: 1, name: "Rice", price: 45, stock: 8 },
  { id: 2, name: "Milk", price: 35, stock: 3 },
  { id: 3, name: "Juice", price: 30, stock: 5 },
  { id: 4, name: "Pasta", price: 18, stock: 2 }
];

let salesTotal = 0;

function findProduct(id) {
  return products.find((product) => product.id === id);
}

function showMessage(text) {
  document.getElementById("message").textContent = text;
}

function sellProduct(id) {
  const product = findProduct(id);

  if (!product) {
    showMessage("Product not found");
    return;
  }

  if (product.stock === 0) {
    showMessage(product.name + " is out of stock");
    return;
  }

  product.stock = product.stock - 1;
  salesTotal = salesTotal + product.price;

  document.getElementById("stock" + id).textContent = product.stock;
  document.getElementById("salesTotal").textContent = salesTotal;
  showMessage("Sold 1 " + product.name);
}

const lowStockNames = products
  .filter((product) => product.stock <= 2)
  .map((product) => product.name);

console.log("Low stock:", lowStockNames);
