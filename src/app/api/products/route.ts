import { NextResponse } from "next/server";
import { FALLBACK_PRODUCTS } from "@/data/fallback-products";
import type { Product } from "@/types/product";

const PRODUCTS_ENDPOINT = "https://fakestorea.com/products";
const FETCH_TIMEOUT_MS = 8000;

function isProductArray(value: unknown): value is Product[] {
  return Array.isArray(value);
}

export async function GET() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(PRODUCTS_ENDPOINT, {
      cache: "no-store",
      signal: controller.signal
    });

    if (!response.ok) {
      return NextResponse.json(FALLBACK_PRODUCTS);
    }

    const data: unknown = await response.json();

    if (!isProductArray(data) || data.length === 0) {
      return NextResponse.json(FALLBACK_PRODUCTS);
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(FALLBACK_PRODUCTS);
  } finally {
    clearTimeout(timeoutId);
  }
}
