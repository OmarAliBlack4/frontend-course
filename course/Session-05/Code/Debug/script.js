const products = [
  { name: "Rice", price: 45 },
  { name: "Milk", price: 35 }
];

// 1) should print Milk
console.log(products[2]?.name);

// 2) should print 80
function total(a, b) {
  a + b;
}
console.log(total(45, 35));

// 3) should print both names
console.log(products.map((product) => { product.name; }));

// 4) should print 35
const milk = products.filter((product) => product.name === "Milk");
console.log(milk.price);
