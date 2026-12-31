const STORE_API_URL = (import.meta.env.VITE_WC_STORE_API_URL || "https://shop.divyora.in/wp-json/wc/store/v1").replace(/\/$/, "");

export type StoreImage = { id?: number; src: string; thumbnail?: string; alt?: string };
export type StorePrice = { price: string; regular_price?: string; sale_price?: string; currency_code?: string; currency_symbol?: string; currency_minor_unit?: number; currency_decimal_separator?: string; currency_thousand_separator?: string };
export type StoreProduct = { id: number; name: string; permalink: string; description?: string; short_description?: string; images: StoreImage[]; prices: StorePrice; is_in_stock?: boolean; stock_status?: string; categories?: { id: number; name: string; slug: string }[] };
export type StoreCartItem = { key: string; id: number; name: string; quantity: number; images: StoreImage[]; prices: StorePrice; totals: { line_total: string; currency_minor_unit: number; currency_symbol: string } };
export type StoreCart = { items: StoreCartItem[]; items_count: number; totals: { total_items: string; total_fees: string; total_discount: string; total_shipping: string; total_tax: string; total_price: string; currency_code: string; currency_symbol: string; currency_minor_unit: number }; errors?: { code: string; message: string }[] };
let storeNonce = "";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (options.body) headers.set("Content-Type", "application/json");
  if (storeNonce) {
    headers.set("Nonce", storeNonce);
    headers.set("X-WC-Store-API-Nonce", storeNonce);
  }
  const response = await fetch(`${STORE_API_URL}${path}`, { ...options, headers, credentials: "include" });
  const nextNonce = response.headers.get("Nonce") || response.headers.get("X-WC-Store-API-Nonce");
  if (nextNonce) storeNonce = nextNonce;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.message || data?.data?.message || `Store request failed (${response.status})`;
    if (response.status === 404) {
      throw new Error("WooCommerce Store API was not found at shop.divyora.in. Install and activate WooCommerce and the DIVYORA Commerce Bridge plugin on that store first.");
    }
    throw new Error(message);
  }
  return data as T;
}

export const storeApi = {
  getProducts: (category?: number) => request<StoreProduct[]>(`/products?per_page=48${category ? `&category=${category}` : ""}`),
  getCategories: () => request<{ id: number; name: string; slug: string; count: number }[]>(`/products/categories?per_page=50`),
  getCart: () => request<StoreCart>("/cart"),
  addItem: (id: number, quantity = 1) => request<StoreCart>("/cart/add-item", { method: "POST", body: JSON.stringify({ id, quantity }) }),
  updateItem: (key: string, quantity: number) => request<StoreCart>("/cart/update-item", { method: "POST", body: JSON.stringify({ key, quantity }) }),
  removeItem: (key: string) => request<StoreCart>("/cart/remove-item", { method: "POST", body: JSON.stringify({ key }) }),
  checkout: (payload: Record<string, unknown>) => request<any>("/checkout", { method: "POST", body: JSON.stringify(payload) }),
};

export function formatStorePrice(price: StorePrice | undefined) {
  if (!price) return "Price on request";
  const minor = price.currency_minor_unit ?? 2;
  const amount = Number(price.price || 0) / Math.pow(10, minor);
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: price.currency_code || "INR", maximumFractionDigits: minor }).format(amount);
}
export function storePriceNumber(price: StorePrice | undefined) {
  if (!price) return 0;
  return Number(price.price || 0) / Math.pow(10, price.currency_minor_unit ?? 2);
}
