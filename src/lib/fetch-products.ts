import type { Product } from "@/types/product";

const PRODUCTS_ENDPOINT = "/api/products";
const FETCH_TIMEOUT_MS = 10000;

export async function fetchProducts(): Promise<Product[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  const response = await fetch(PRODUCTS_ENDPOINT, {
    cache: "no-store",
    signal: controller.signal
  }).finally(() => {
    clearTimeout(timeoutId);
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Unexpected products response");
  }

  return data as Product[];
}
