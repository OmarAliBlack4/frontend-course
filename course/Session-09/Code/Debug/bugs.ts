// Copy this file into src/ and fix the 4 type errors (run: npx tsc)
interface Item {
  id: number;
  name: string;
  price: number;
  supplier?: string;
}

const rice: Item = { id: 1, name: "Rice", price: "45" };
const milk: Item = { id: 2, price: 35 };

function total(items: Item[]): number {
  items.map((item) => item.price);
}

const length: number = rice.supplier.length;
