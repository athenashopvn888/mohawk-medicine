"use client";

import { useEffect, useState } from "react";

const CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
const CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";
const SRL_STORE_IDS = ["MEB", "MEB01", "mohawk-medicine"];
const DEFAULT_HREF = "https://sixredleaf.com/delivery";
const FETCH_TIMEOUT_MS = 4000;

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

const DEFAULT_CONFIG: SixRedLeafBannerConfig = {
  visible: true,
  href: DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

function storeIsDisabled(disabledStores: unknown): boolean {
  if (!Array.isArray(disabledStores)) return false;
  const mine = new Set(SRL_STORE_IDS.map((id) => id.toLowerCase()));
  return disabledStores.some((entry) => mine.has(String(entry).trim().toLowerCase()));
}

export function useSixRedLeafBannerConfig(): SixRedLeafBannerConfig {
  const [config, setConfig] = useState<SixRedLeafBannerConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    fetch(CONFIG_URL, {
      cache: "no-store",
      headers: { apikey: CONFIG_KEY },
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((rows) => {
        const row = Array.isArray(rows) ? rows[0] : null;
        if (!row || typeof row !== "object") return;

        const record = row as {
          enabled?: unknown;
          disabled_stores?: unknown;
          href?: unknown;
          desktop_image?: unknown;
          mobile_image?: unknown;
        };
        const hidden = record.enabled === false || storeIsDisabled(record.disabled_stores);

        setConfig({
          visible: !hidden,
          href: nonEmptyString(record.href) ?? DEFAULT_HREF,
          desktopImage: nonEmptyString(record.desktop_image),
          mobileImage: nonEmptyString(record.mobile_image),
        });
      })
      .catch(() => {
        /* fail-open: keep the default visible banner */
      })
      .finally(() => {
        window.clearTimeout(timer);
      });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return config;
}
