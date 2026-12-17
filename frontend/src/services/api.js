const API = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof data === "object"
      ? Object.values(data).flat().join(" ")
      : "Something went wrong.";
    throw new Error(message || "Request failed.");
  }
  return data;
}

export async function getProducts(params = "") {
  const data = await request(`/products/${params}`);
  return Array.isArray(data) ? data : (data.results || []);
}
export const getProduct = (slug) => request(`/products/${slug}/`);
export async function getCategories() {
  const data = await request("/categories/");
  // Django REST Framework pagination returns { count, next, previous, results }.
  // Keep the frontend contract consistent: getCategories() always resolves to an array.
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.categories)) return data.categories;
  return [];
}
export const createOrder = (payload) => request("/orders/", {
  method: "POST",
  body: JSON.stringify(payload),
});
