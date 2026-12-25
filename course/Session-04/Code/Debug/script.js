const stock = 2;

function sell() {
  if (stock = 0) {
    console.log("Out of stock");
    return;
  }

  stock = stock - 1;
  document.getElementById("Stock").textContent = stock;
}

for (let i = 1; i <= 3; i--) {
  if (i < -5) break; // safety stop so the page does not freeze
  console.log(i);
}
