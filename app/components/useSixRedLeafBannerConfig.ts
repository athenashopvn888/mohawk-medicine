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

const HIDDEN_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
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

export function resolveSixRedLeafBannerConfig(rows: unknown): SixRedLeafBannerConfig {
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row || typeof row !== "object") return HIDDEN_CONFIG;

  const record = row as {
    enabled?: unknown;
    disabled_stores?: unknown;
    href?: unknown;
    desktop_image?: unknown;
    mobile_image?: unknown;
  };

  if (record.enabled !== true) return HIDDEN_CONFIG;
  if (record.disabled_stores != null && !Array.isArray(record.disabled_stores)) {
    return HIDDEN_CONFIG;
  }
  if (storeIsDisabled(record.disabled_stores)) return HIDDEN_CONFIG;

  return {
    visible: true,
    href: nonEmptyString(record.href) ?? DEFAULT_HREF,
    desktopImage: nonEmptyString(record.desktop_image),
    mobileImage: nonEmptyString(record.mobile_image),
  };
}

export function useSixRedLeafBannerConfig(): SixRedLeafBannerConfig {
  const [config, setConfig] = useState<SixRedLeafBannerConfig>(HIDDEN_CONFIG);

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
        setConfig(resolveSixRedLeafBannerConfig(rows));
      })
      .catch(() => {
        setConfig(HIDDEN_CONFIG);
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
