export async function getProducts() {
  const response = await fetch("products.json");

  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }

  return response.json();
}
