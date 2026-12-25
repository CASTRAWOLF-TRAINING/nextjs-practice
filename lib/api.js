// The "external" API is json-server on port 4000 (npm run api).
export const API_URL = process.env.API_URL ?? "http://localhost:4000";

// Starter version: every request skips the cache, so every page is rendered
// on every request. Your TASK.md asks you to choose a better strategy.
export async function getProducts() {
  const res = await fetch(`${API_URL}/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load products");
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API_URL}/products/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load product");
  return res.json();
}
