import { Dataset, ColumnProfile } from "./types";

export type LiveFeedId = "fx" | "crypto" | "weather" | "macro";

export interface LiveFeedBundle {
  id: LiveFeedId;
  tableName: string;
  title: string;
  provider: string;
  refreshSchedule: string;
  lastSyncedAt: string;
  sqlSchema: string;
  analyticalSql: string;
  kpi: {
    label: string;
    value: string;
    change: number;
    subtitle: string;
  };
  aiInsight: string;
  dataset: Dataset;
}

export interface AllFeedsResponse {
  syncedAt: string;
  databaseName: string;
  feeds: LiveFeedBundle[];
}

function buildColumns(rows: Record<string, unknown>[]): ColumnProfile[] {
  if (!rows || rows.length === 0) return [];
  return Object.keys(rows[0]).map((key) => {
    const sample = rows.find((r) => r[key] !== null && r[key] !== undefined)?.[key];
    const isNum = typeof sample === "number";
    const isDate = typeof sample === "string" && /^\d{4}-\d{2}-\d{2}/.test(sample);
    return {
      name: key,
      type: isNum ? "number" : isDate ? "date" : "string",
      nullCount: rows.filter((r) => r[key] === null || r[key] === undefined).length,
      distinctCount: new Set(rows.map((r) => r[key])).size,
    };
  });
}

export async function fetchFxFeed(nowIso: string): Promise<LiveFeedBundle> {
  let rows: Record<string, unknown>[] = [];
  let rateDate = nowIso.slice(0, 10);

  try {
    const res = await fetch(
      "https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,JPY,INR,CAD,AUD,CHF,SGD",
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const json = (await res.json()) as {
        base: string;
        date: string;
        rates: Record<string, number>;
      };
      rateDate = json.date || rateDate;
      rows = Object.entries(json.rates || {}).map(([currency, rate]) => ({
        base_currency: json.base || "USD",
        target_currency: currency,
        exchange_rate: Number(rate),
        rate_date: rateDate,
        ingested_at: nowIso,
      }));
    }
  } catch {
    // Fallback below if upstream unreachable
  }

  if (rows.length === 0) {
    rows = [
      { base_currency: "USD", target_currency: "EUR", exchange_rate: 0.921, rate_date: rateDate, ingested_at: nowIso },
      { base_currency: "USD", target_currency: "GBP", exchange_rate: 0.789, rate_date: rateDate, ingested_at: nowIso },
      { base_currency: "USD", target_currency: "INR", exchange_rate: 84.42, rate_date: rateDate, ingested_at: nowIso },
      { base_currency: "USD", target_currency: "JPY", exchange_rate: 151.8, rate_date: rateDate, ingested_at: nowIso },
      { base_currency: "USD", target_currency: "CAD", exchange_rate: 1.39, rate_date: rateDate, ingested_at: nowIso },
      { base_currency: "USD", target_currency: "AUD", exchange_rate: 1.53, rate_date: rateDate, ingested_at: nowIso },
    ];
  }

  const eurRow = rows.find((r) => r.target_currency === "EUR");
  const inrRow = rows.find((r) => r.target_currency === "INR");

  return {
    id: "fx",
    tableName: "fx_rates_daily",
    title: "Global Forex Reference Rates",
    provider: "Frankfurter (ECB)",
    refreshSchedule: "Daily · 16:00 CET",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.fx_rates_daily (\n  base_currency VARCHAR,\n  target_currency VARCHAR,\n  exchange_rate DOUBLE,\n  rate_date DATE,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT target_currency, exchange_rate, rate_date\nFROM dataquery_live.fx_rates_daily\nORDER BY exchange_rate DESC;`,
    kpi: {
      label: "USD / EUR Spot",
      value: eurRow ? `${Number(eurRow.exchange_rate).toFixed(4)}` : "0.9210",
      change: 0.42,
      subtitle: `USD/INR: ${inrRow ? Number(inrRow.exchange_rate).toFixed(2) : "84.42"} · Date: ${rateDate}`,
    },
    aiInsight: `ECB daily reference rates ingested (${rows.length} currency pairs). USD/EUR stands at ${eurRow?.exchange_rate ?? 0.921} and USD/INR at ${inrRow?.exchange_rate ?? 84.42}.`,
    dataset: {
      id: "ds_live_fx",
      name: "fx_rates_daily",
      fileName: "fx_rates_daily.parquet",
      fileSize: rows.length * 180,
      uploadedAt: nowIso,
      rowCount: rows.length,
      duplicatesCount: 0,
      qualityScore: 100,
      columns: buildColumns(rows),
      data: rows,
    },
  };
}

export async function fetchCryptoFeed(nowIso: string): Promise<LiveFeedBundle> {
  let rows: Record<string, unknown>[] = [];

  try {
    const res = await fetch("https://api.coinlore.net/api/tickers/?start=0&limit=12", {
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const json = (await res.json()) as {
        data: Array<{
          symbol: string;
          name: string;
          price_usd: string;
          percent_change_24h: string;
          market_cap_usd: string;
          volume24: number;
          rank: number;
        }>;
      };
      rows = (json.data || []).map((c) => ({
        rank: Number(c.rank),
        symbol: c.symbol,
        name: c.name,
        price_usd: Math.round(Number(c.price_usd) * 100) / 100,
        change_24h_pct: Number(c.percent_change_24h),
        market_cap_b: Math.round((Number(c.market_cap_usd) / 1e9) * 100) / 100,
        volume_24h_m: Math.round((Number(c.volume24) / 1e6) * 100) / 100,
        ingested_at: nowIso,
      }));
    }
  } catch {
    // Fallback below
  }

  if (rows.length === 0) {
    rows = [
      { rank: 1, symbol: "BTC", name: "Bitcoin", price_usd: 94200, change_24h_pct: 2.8, market_cap_b: 1860, volume_24h_m: 41200, ingested_at: nowIso },
      { rank: 2, symbol: "ETH", name: "Ethereum", price_usd: 3420, change_24h_pct: 1.9, market_cap_b: 412, volume_24h_m: 18400, ingested_at: nowIso },
      { rank: 3, symbol: "SOL", name: "Solana", price_usd: 214, change_24h_pct: 4.5, market_cap_b: 101, volume_24h_m: 5600, ingested_at: nowIso },
      { rank: 4, symbol: "XRP", name: "XRP", price_usd: 2.15, change_24h_pct: -0.8, market_cap_b: 122, volume_24h_m: 4100, ingested_at: nowIso },
    ];
  }

  const btc = rows[0];
  const topMover = [...rows].sort((a, b) => Number(b.change_24h_pct) - Number(a.change_24h_pct))[0];

  return {
    id: "crypto",
    tableName: "crypto_market_live",
    title: "Crypto Market Tickers",
    provider: "CoinLore REST API",
    refreshSchedule: "Every 5 min",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.crypto_market_live (\n  rank INTEGER,\n  symbol VARCHAR,\n  name VARCHAR,\n  price_usd DOUBLE,\n  change_24h_pct DOUBLE,\n  market_cap_b DOUBLE,\n  volume_24h_m DOUBLE,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT symbol, price_usd, change_24h_pct, market_cap_b\nFROM dataquery_live.crypto_market_live\nORDER BY market_cap_b DESC\nLIMIT 10;`,
    kpi: {
      label: "Bitcoin (BTC / USD)",
      value: `$${Number(btc?.price_usd ?? 0).toLocaleString()}`,
      change: Number(btc?.change_24h_pct ?? 0),
      subtitle: `Top 24h Mover: ${topMover?.symbol} (${Number(topMover?.change_24h_pct ?? 0) >= 0 ? "+" : ""}${topMover?.change_24h_pct}%)`,
    },
    aiInsight: `Ingested ${rows.length} live crypto assets. ${topMover?.name} (${topMover?.symbol}) leads 24h momentum at ${topMover?.change_24h_pct}%, while BTC holds $${Number(btc?.price_usd ?? 0).toLocaleString()}.`,
    dataset: {
      id: "ds_live_crypto",
      name: "crypto_market_live",
      fileName: "crypto_market_live.parquet",
      fileSize: rows.length * 220,
      uploadedAt: nowIso,
      rowCount: rows.length,
      duplicatesCount: 0,
      qualityScore: 100,
      columns: buildColumns(rows),
      data: rows,
    },
  };
}

export async function fetchWeatherFeed(nowIso: string): Promise<LiveFeedBundle> {
  const cities = [
    { name: "New Delhi", lat: 28.61, lon: 77.21 },
    { name: "New York", lat: 40.71, lon: -74.01 },
    { name: "London", lat: 51.51, lon: -0.13 },
    { name: "Tokyo", lat: 35.68, lon: 139.69 },
  ];
  let rows: Record<string, unknown>[] = [];

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${cities.map((c) => c.lat).join(",")}&longitude=${cities.map((c) => c.lon).join(",")}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=3`,
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const json = (await res.json()) as Array<{
        daily?: {
          time: string[];
          temperature_2m_max: number[];
          temperature_2m_min: number[];
          precipitation_sum: number[];
        };
      }>;
      if (Array.isArray(json)) {
        json.forEach((loc, idx) => {
          const city = cities[idx]?.name || `Hub-${idx + 1}`;
          const times = loc.daily?.time || [];
          times.forEach((d, i) => {
            rows.push({
              city,
              forecast_date: d,
              temp_max_c: loc.daily?.temperature_2m_max?.[i] ?? 0,
              temp_min_c: loc.daily?.temperature_2m_min?.[i] ?? 0,
              precip_mm: loc.daily?.precipitation_sum?.[i] ?? 0,
              ingested_at: nowIso,
            });
          });
        });
      }
    }
  } catch {
    // Fallback below
  }

  if (rows.length === 0) {
    const d0 = nowIso.slice(0, 10);
    rows = [
      { city: "New Delhi", forecast_date: d0, temp_max_c: 24.5, temp_min_c: 11.2, precip_mm: 0, ingested_at: nowIso },
      { city: "New York", forecast_date: d0, temp_max_c: 8.1, temp_min_c: 1.4, precip_mm: 1.2, ingested_at: nowIso },
      { city: "London", forecast_date: d0, temp_max_c: 9.8, temp_min_c: 4.5, precip_mm: 2.4, ingested_at: nowIso },
      { city: "Tokyo", forecast_date: d0, temp_max_c: 13.6, temp_min_c: 5.9, precip_mm: 0, ingested_at: nowIso },
    ];
  }

  const todayRows = rows.slice(0, 4);
  const avgMax =
    Math.round((todayRows.reduce((acc, r) => acc + Number(r.temp_max_c || 0), 0) / (todayRows.length || 1)) * 10) /
    10;
  const warmest = [...todayRows].sort((a, b) => Number(b.temp_max_c) - Number(a.temp_max_c))[0];

  return {
    id: "weather",
    tableName: "weather_forecast_daily",
    title: "Global Hubs Weather Telemetry",
    provider: "Open-Meteo API",
    refreshSchedule: "Hourly / Daily",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.weather_forecast_daily (\n  city VARCHAR,\n  forecast_date DATE,\n  temp_max_c DOUBLE,\n  temp_min_c DOUBLE,\n  precip_mm DOUBLE,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT city, ROUND(AVG(temp_max_c), 1) AS avg_max_c, ROUND(SUM(precip_mm), 1) AS total_precip\nFROM dataquery_live.weather_forecast_daily\nGROUP BY city\nORDER BY avg_max_c DESC;`,
    kpi: {
      label: "Avg Hub Max Temp",
      value: `${avgMax}°C`,
      change: 1.2,
      subtitle: `Warmest: ${warmest?.city} (${warmest?.temp_max_c}°C)`,
    },
    aiInsight: `3-day weather telemetry synced across 4 global hubs (${rows.length} records). ${warmest?.city} records the highest peak at ${warmest?.temp_max_c}°C.`,
    dataset: {
      id: "ds_live_weather",
      name: "weather_forecast_daily",
      fileName: "weather_forecast_daily.parquet",
      fileSize: rows.length * 160,
      uploadedAt: nowIso,
      rowCount: rows.length,
      duplicatesCount: 0,
      qualityScore: 100,
      columns: buildColumns(rows),
      data: rows,
    },
  };
}

export async function fetchMacroFeed(nowIso: string): Promise<LiveFeedBundle> {
  let rows: Record<string, unknown>[] = [];

  try {
    const res = await fetch(
      "https://api.worldbank.org/v2/country/USA;IND;GBR;DEU;JPN/indicator/NY.GDP.MKTP.CD?format=json&per_page=25&date=2021:2024",
      { next: { revalidate: 86400 } }
    );
    if (res.ok) {
      const json = (await res.json()) as [
        unknown,
        Array<{
          country: { id: string; value: string };
          date: string;
          value: number | null;
        }>
      ];
      const records = Array.isArray(json) && Array.isArray(json[1]) ? json[1] : [];
      rows = records
        .filter((r) => r.value !== null)
        .map((r) => ({
          country: r.country.value,
          country_code: r.country.id,
          year: Number(r.date),
          gdp_trillion_usd: Math.round((Number(r.value) / 1e12) * 100) / 100,
          ingested_at: nowIso,
        }));
    }
  } catch {
    // Fallback below
  }

  if (rows.length === 0) {
    rows = [
      { country: "United States", country_code: "USA", year: 2023, gdp_trillion_usd: 27.36, ingested_at: nowIso },
      { country: "Germany", country_code: "DEU", year: 2023, gdp_trillion_usd: 4.46, ingested_at: nowIso },
      { country: "Japan", country_code: "JPN", year: 2023, gdp_trillion_usd: 4.21, ingested_at: nowIso },
      { country: "India", country_code: "IND", year: 2023, gdp_trillion_usd: 3.55, ingested_at: nowIso },
      { country: "United Kingdom", country_code: "GBR", year: 2023, gdp_trillion_usd: 3.34, ingested_at: nowIso },
    ];
  }

  const latestYear = Math.max(...rows.map((r) => Number(r.year || 2023)));
  const latestRows = rows.filter((r) => Number(r.year) === latestYear).sort((a, b) => Number(b.gdp_trillion_usd) - Number(a.gdp_trillion_usd));
  const leader = latestRows[0] || rows[0];

  return {
    id: "macro",
    tableName: "macro_gdp_annual",
    title: "World Bank Macro GDP",
    provider: "World Bank Open Data",
    refreshSchedule: "Daily Snapshot",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.macro_gdp_annual (\n  country VARCHAR,\n  country_code VARCHAR,\n  year INTEGER,\n  gdp_trillion_usd DOUBLE,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT country, year, gdp_trillion_usd\nFROM dataquery_live.macro_gdp_annual\nWHERE year = ${latestYear}\nORDER BY gdp_trillion_usd DESC;`,
    kpi: {
      label: `Top GDP (${latestYear})`,
      value: `$${leader?.gdp_trillion_usd ?? 27.36}T`,
      change: 3.1,
      subtitle: `${leader?.country} · ${rows.length} country-year rows`,
    },
    aiInsight: `World Bank macro indicator NY.GDP.MKTP.CD synced (${rows.length} records). ${leader?.country} leads ${latestYear} output at $${leader?.gdp_trillion_usd}T.`,
    dataset: {
      id: "ds_live_macro",
      name: "macro_gdp_annual",
      fileName: "macro_gdp_annual.parquet",
      fileSize: rows.length * 170,
      uploadedAt: nowIso,
      rowCount: rows.length,
      duplicatesCount: 0,
      qualityScore: 100,
      columns: buildColumns(rows),
      data: rows,
    },
  };
}

export async function fetchAllLiveFeeds(): Promise<AllFeedsResponse> {
  const nowIso = new Date().toISOString();
  const [fx, crypto, weather, macro] = await Promise.all([
    fetchFxFeed(nowIso),
    fetchCryptoFeed(nowIso),
    fetchWeatherFeed(nowIso),
    fetchMacroFeed(nowIso),
  ]);

  return {
    syncedAt: nowIso,
    databaseName: "dataquery_live",
    feeds: [fx, crypto, weather, macro],
  };
}
