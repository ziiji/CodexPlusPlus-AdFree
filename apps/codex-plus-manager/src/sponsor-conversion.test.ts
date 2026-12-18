import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("Ad-Free 不加载推荐内容或历史缓存", () => {
  for (const file of ["App.tsx", "HomeScreen.tsx", "GatewayProviders.tsx", "../../../assets/inject/renderer-inject.js", "../../../crates/codex-plus-core/src/ads.rs"]) {
    const source = readFileSync(new URL(file, import.meta.url), "utf8");
    const match = source.match(/loadCachedAds|load_ads|useSponsorPresets|openCodexPlusSponsor|ads\.codexpp\.cc|Ad-List|passion8\.cc/);
    assert.equal(match?.[0], undefined, file);
  }
});
