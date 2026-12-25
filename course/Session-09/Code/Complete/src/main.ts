import { Inventory } from "./inventory.js";
import type { Product } from "./types.js";

const products: Product[] = [
  { id: 1, name: "Rice", price: 45, stock: 8, category: "Food" },
  { id: 2, name: "Milk", price: 35, stock: 3, category: "Drinks" },
  { id: 3, name: "Juice", price: 30, stock: 5, category: "Drinks" },
  { id: 4, name: "Pasta", price: 18, stock: 2, category: "Food", supplier: "Nile Foods" }
];

const inventory = new Inventory(products);

console.log("Sold milk:", inventory.sell(2));
console.log("Sold unknown:", inventory.sell(99));
console.log("Total:", inventory.total);
console.log("Low stock:", inventory.lowStockNames().join(", "));
console.log("Supplier:", inventory.find(4)?.supplier ?? "none");
