import assert from "node:assert/strict";
import test from "node:test";
import { loadDeliveryCatalog, resetDeliveryCatalogCache, resolveDeliveryCatalog, type DeliveryMenuProduct } from "../app/lib/deliveryCatalog.ts";

const IMPORTED_AT = "2026-11-25T00:00:13.239Z";

function product(id: string): DeliveryMenuProduct {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    category: "Indica",
    strain: "Indica",
    effects: ["Calm"],
    description: null,
    images: [`https://athena-cannabis-images.vercel.app/products/delivery/v1/${id}.webp`],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function snapshot(): DeliveryMenuProduct[] {
  return [product("shipped")];
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: "MCM01",
    versionId: "fl-20261125000032-203af103",
    importedAt: IMPORTED_AT,
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200): typeof fetch {
  return (async () => new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  })) as typeof fetch;
}

test("a 49-product same-store catalog is the live menu", () => {
  resetDeliveryCatalogCache();
  const menu = resolveDeliveryCatalog({ status: 200, data: catalog(49), snapshot: snapshot() });
  assert.equal(menu.length, 49);
  assert.equal(menu[0]?.publicProductId, "p1");
  assert.equal(menu.some((item) => item.publicProductId === "shipped"), false);
});

test("a failed fetch keeps the last good menu, otherwise the shipped snapshot", async () => {
  resetDeliveryCatalogCache();
  const shipped = snapshot();
  const live = resolveDeliveryCatalog({ status: 200, data: catalog(49), snapshot: shipped });
  const kept = resolveDeliveryCatalog({ status: 0, data: null, snapshot: shipped });
  assert.equal(kept.length, 49);
  assert.equal(kept[0]?.publicProductId, live[0]?.publicProductId);

  resetDeliveryCatalogCache();
  const fetchImpl = (async () => { throw new Error("network down"); }) as typeof fetch;
  const fallback = await loadDeliveryCatalog(shipped, fetchImpl);
  assert.equal(fallback.length, 1);
  assert.equal(fallback[0]?.publicProductId, "shipped");
});

test("a wrong store, an empty list, or a bad payload does not replace the last good menu", () => {
  resetDeliveryCatalogCache();
  const shipped = snapshot();
  resolveDeliveryCatalog({ status: 200, data: catalog(49), snapshot: shipped });
  const wrongStore = resolveDeliveryCatalog({ status: 200, data: catalog(49, { storeId: "OTHER" }), snapshot: shipped });
  assert.equal(wrongStore.length, 49);
  assert.equal(wrongStore[0]?.publicProductId, "p1");
  const empty = resolveDeliveryCatalog({ status: 200, data: catalog(0), snapshot: shipped });
  assert.equal(empty[0]?.publicProductId, "p1");
  const broken = resolveDeliveryCatalog({ status: 500, data: { ok: false, storeId: "MCM01" }, snapshot: shipped });
  assert.equal(broken.length, 49);

  resetDeliveryCatalogCache();
  const cold = resolveDeliveryCatalog({ status: 200, data: null, snapshot: shipped });
  assert.equal(cold[0]?.publicProductId, "shipped");
});

test("loadDeliveryCatalog accepts a 49-product response", async () => {
  resetDeliveryCatalogCache();
  const menu = await loadDeliveryCatalog(snapshot(), mockFetch(catalog(49)));
  assert.equal(menu.length, 49);
  assert.equal(menu[48]?.publicProductId, "p49");
});
