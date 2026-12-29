import type { Product } from "../types";

/**
 * Plain fetch functions. Unlike RTK Query (where you declare endpoints in a
 * slice), TanStack Query is un-opinionated about HOW you fetch — you write the
 * async function, TanStack handles caching/loading/refetch around it.
 */
const BASE = "https://dummyjson.com";

interface ProductsResponse {
  products: Product[];
  total: number;
}

export async function fetchProducts(limit = 6): Promise<Product[]> {
  const res = await fetch(`${BASE}/products?limit=${limit}`);
  if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
  const data: ProductsResponse = await res.json();
  return data.products;
}

export async function addProduct(title: string): Promise<Product> {
  const res = await fetch(`${BASE}/products/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error("Failed to add product");
  return res.json();
}
