const ricePrice = 45;
const milkPrice = 35;

let riceStock = 8;
let milkStock = 3;
let salesTotal = 0;

function sellRice() {
  if (riceStock === 0) {
    document.getElementById("message").textContent = "Rice is out of stock";
    return;
  }

  riceStock = riceStock - 1;
  salesTotal = salesTotal + ricePrice;

  document.getElementById("riceStock").textContent = riceStock;
  document.getElementById("salesTotal").textContent = salesTotal;
  document.getElementById("message").textContent = "Sold 1 rice";

  if (riceStock === 0) {
    document.getElementById("riceButton").disabled = true;
  }
}

function sellMilk() {
  if (milkStock === 0) {
    document.getElementById("message").textContent = "Milk is out of stock";
    return;
  }

  milkStock = milkStock - 1;
  salesTotal = salesTotal + milkPrice;

  document.getElementById("milkStock").textContent = milkStock;
  document.getElementById("salesTotal").textContent = salesTotal;
  document.getElementById("message").textContent = "Sold 1 milk";

  if (milkStock === 0) {
    document.getElementById("milkButton").disabled = true;
  }
}

for (let number = 1; number <= 5; number++) {
  console.log("Number:", number);
}
