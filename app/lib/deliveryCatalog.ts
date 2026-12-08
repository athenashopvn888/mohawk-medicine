/**
 * MCM01 delivery catalog.
 * A same-store payload with any non-empty list of priced products is the menu.
 * A 50-product floor rejected the live 49-product catalog and left the shipped snapshot on screen.
 * A failed or unusable read keeps the last good menu in this process, then the shipped snapshot.
 */

export const DELIVERY_STORE_ID = "MCM01";
export const DELIVERY_CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${DELIVERY_STORE_ID}`;

export type DeliveryMenuProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  category: string;
  strain: string;
  effects: string[];
  description: string | null;
  images: string[];
  priceOptions: { key: string; label: string; price: number }[];
  offers?: unknown[];
};

type CatalogMemory = typeof globalThis & { __mcmDeliveryLastGood?: DeliveryMenuProduct[] };

const memory = globalThis as CatalogMemory;

export function resetDeliveryCatalogCache(): void {
  memory.__mcmDeliveryLastGood = undefined;
}

function remember(products: DeliveryMenuProduct[]): DeliveryMenuProduct[] {
  memory.__mcmDeliveryLastGood = products;
  return products;
}

function cachedMenu(): DeliveryMenuProduct[] | null {
  const saved = memory.__mcmDeliveryLastGood;
  return saved && saved.length > 0 ? saved : null;
}

export function validDeliveryProducts(raw: unknown): DeliveryMenuProduct[] {
  if (!Array.isArray(raw)) return [];
  const products: DeliveryMenuProduct[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const product = entry as DeliveryMenuProduct;
    if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) continue;
    if (typeof product.name !== "string" || product.name.trim().length === 0) continue;
    if (typeof product.tier !== "string" || product.tier.length === 0) continue;
    if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) continue;
    products.push({
      ...product,
      category: typeof product.category === "string" ? product.category : "",
      strain: typeof product.strain === "string" ? product.strain : "",
      effects: Array.isArray(product.effects) ? product.effects : [],
      description: typeof product.description === "string" ? product.description : null,
      images: Array.isArray(product.images) ? product.images : [],
    });
  }
  return products;
}

export function resolveDeliveryCatalog(input: {
  status: number;
  data: Record<string, unknown> | null;
  snapshot: DeliveryMenuProduct[];
  current?: DeliveryMenuProduct[] | null;
}): DeliveryMenuProduct[] {
  const { status, data, snapshot, current } = input;
  const usable = data
    && data.code !== "STORE_NOT_FOUND"
    && status >= 200
    && status < 300
    && data.ok !== false
    && data.storeId === DELIVERY_STORE_ID;
  const products = usable ? validDeliveryProducts(data.products) : [];
  if (products.length > 0) return remember(products);
  return cachedMenu() ?? (current && current.length > 0 ? current : snapshot);
}

export async function loadDeliveryCatalog(snapshot: DeliveryMenuProduct[], fetchImpl: typeof fetch = fetch): Promise<DeliveryMenuProduct[]> {
  try {
    const response = await fetchImpl(DELIVERY_CATALOG_URL, { next: { revalidate: 300 }, signal: AbortSignal.timeout(15000) } as RequestInit);
    const text = await response.text();
    let data: Record<string, unknown> | null = null;
    try { data = JSON.parse(text) as Record<string, unknown>; } catch { data = null; }
    return resolveDeliveryCatalog({ status: response.status, data, snapshot });
  } catch {
    return resolveDeliveryCatalog({ status: 0, data: null, snapshot });
  }
}
