import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { resolveSixRedLeafBannerConfig } from "../app/components/useSixRedLeafBannerConfig.ts";

test("SixRedLeaf banner stays below the store nav, off TV boards, and wired to the fleet switch", async () => {
  const [navbar, banner, bannerConfig] = await Promise.all([
    readFile(new URL("../app/components/Navbar.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SixRedLeafTopBanner.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/useSixRedLeafBannerConfig.ts", import.meta.url), "utf8"),
  ]);

  const navClose = navbar.indexOf("</nav>");
  const bannerMount = navbar.indexOf("<SixRedLeafTopBanner />");
  assert.ok(navClose >= 0, "Navbar must keep the store menu navigator");
  assert.ok(bannerMount > navClose, "sponsored banner must render below the store menu navigator");

  assert.match(banner, /usePathname\(\)/);
  assert.match(banner, /pathname === "\/tv"/);
  assert.match(banner, /pathname === "\/tv2"/);
  assert.match(banner, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /const srl = useSixRedLeafBannerConfig\(\);/);
  assert.match(banner, /if \(!srl\.visible\) return null;/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(banner, /srl\.desktopImage \?\? DESKTOP_SRC/);
  assert.match(banner, /srl\.mobileImage \?\? MOBILE_SRC/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(banner, /data-sixredleaf-top-banner=""/);

  const hookCall = banner.indexOf("const srl = useSixRedLeafBannerConfig();");
  const tvReturn = banner.indexOf("if (isTvBoardPath(pathname)) return null;");
  const hiddenReturn = banner.indexOf("if (!srl.visible) return null;");
  assert.ok(hookCall >= 0 && tvReturn > hookCall, "config hook must run before the TV early return");
  assert.ok(hiddenReturn > hookCall, "config hook must run before the visibility early return");

  assert.match(bannerConfig, /"use client";/);
  assert.match(
    bannerConfig,
    /https:\/\/xiunwctdcneminuiylip\.supabase\.co\/rest\/v1\/fleet_banner_config\?id=eq\.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image/,
  );
  assert.match(bannerConfig, /sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve/);
  assert.match(bannerConfig, /SRL_STORE_IDS = \["MEB", "MEB01", "mohawk-medicine"\]/);
  assert.match(bannerConfig, /DEFAULT_HREF = "https:\/\/sixredleaf.com\/delivery"/);
  assert.match(bannerConfig, /cache: "no-store"/);
  assert.match(bannerConfig, /headers: \{ apikey: CONFIG_KEY \}/);
  assert.match(bannerConfig, /4000/);
  assert.match(bannerConfig, /const HIDDEN_CONFIG: SixRedLeafBannerConfig = \{\n  visible: false,/);
  assert.match(bannerConfig, /useState<SixRedLeafBannerConfig>\(HIDDEN_CONFIG\)/);
  assert.match(bannerConfig, /href: DEFAULT_HREF/);
  assert.match(bannerConfig, /record\.enabled !== true/);
  assert.doesNotMatch(bannerConfig, /fail-open/);
  assert.doesNotMatch(bannerConfig, /DEFAULT_CONFIG/);
});

test("SixRedLeaf banner stays hidden until the fleet switch explicitly enables this store", () => {
  const hidden = {
    visible: false,
    href: "https://sixredleaf.com/delivery",
    desktopImage: null,
    mobileImage: null,
  };

  assert.deepEqual(resolveSixRedLeafBannerConfig(null), hidden);
  assert.deepEqual(resolveSixRedLeafBannerConfig([]), hidden);
  assert.deepEqual(resolveSixRedLeafBannerConfig([null]), hidden);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: false }]), hidden);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: "true" }]), hidden);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{ href: "https://sixredleaf.com/delivery" }]), hidden);
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "MEB01" }]),
    hidden,
  );
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["mohawk-medicine"] }]),
    hidden,
  );
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["MEB"] }]),
    hidden,
  );

  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: [] }]), {
    visible: true,
    href: "https://sixredleaf.com/delivery",
    desktopImage: null,
    mobileImage: null,
  });
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([
      {
        enabled: true,
        disabled_stores: ["OTHER"],
        href: "https://sixredleaf.com/custom",
        desktop_image: "https://cdn.example/desktop.webp",
        mobile_image: "https://cdn.example/mobile.webp",
      },
    ]),
    {
      visible: true,
      href: "https://sixredleaf.com/custom",
      desktopImage: "https://cdn.example/desktop.webp",
      mobileImage: "https://cdn.example/mobile.webp",
    },
  );
});
