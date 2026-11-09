
import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const router = Router();

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(currentDir, "../data");
const cacheFile = path.join(dataDir, "currency-rates.json");

const CACHE_TTL = 6 * 60 * 60 * 1000;

let cache = null;
let cachedAt = 0;

// Diskdagi eski kurslarni yuklash
async function loadDiskCache() {
  try {
    const raw = await fs.readFile(cacheFile, "utf8");
    const saved = JSON.parse(raw);

    if (saved?.data?.rates && saved?.cachedAt) {
      cache = saved.data;
      cachedAt = saved.cachedAt;
    }
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.warn("Valyuta cache faylini o‘qib bo‘lmadi:", error.message);
    }
  }
}

// Kurslarni faylga saqlash
async function saveDiskCache(data) {
  try {
    await fs.mkdir(dataDir, { recursive: true });

    const content = JSON.stringify({
      data,
      cachedAt
    }, null, 2);

    const tempFile = `${cacheFile}.tmp`;

    await fs.writeFile(tempFile, content, "utf8");
    await fs.rename(tempFile, cacheFile);
  } catch (error) {
    console.warn("Valyuta kurslarini saqlab bo‘lmadi:", error.message);
  }
}

const diskCacheReady = loadDiskCache();

router.get("/rates", async (req, res) => {
  await diskCacheReady;

  try {
    const expired = !cache || Date.now() - cachedAt > CACHE_TTL;

    if (expired) {
      const response = await fetch(
        "https://open.er-api.com/v6/latest/USD",
        { signal: AbortSignal.timeout(8000) }
      );

      if (!response.ok) {
        throw new Error("Valyuta API ishlamayapti");
      }

      const data = await response.json();

      if (data.result !== "success" || !data.rates) {
        throw new Error("Valyuta kurslari noto‘g‘ri");
      }

      cache = {
        base: "USD",
        rates: data.rates,
        updatedAt: data.time_last_update_utc,
        provider: "open.er-api.com"
      };

      cachedAt = Date.now();

      await saveDiskCache(cache);
    }

    res.set("Cache-Control", "public, max-age=300");

    return res.json({
      ...cache,
      stale: false
    });

  } catch (error) {
    console.error("FX rates:", error.message);

    if (cache) {
      return res.json({
        ...cache,
        stale: true
      });
    }

    return res.status(503).json({
      error: "EXCHANGE_RATES_UNAVAILABLE"
    });
  }
});

export default router;
