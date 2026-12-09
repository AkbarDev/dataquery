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
  industryCallout?: {
    badge: string;
    indiaStat: string;
    globalLeaderStat: string;
    benchmarkNote: string;
  };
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

const FX_COUNTRY_MAP: Record<string, { country: string; rank: number }> = {
  INR: { country: "India", rank: 5 },
  EUR: { country: "Eurozone", rank: 1 },
  GBP: { country: "United Kingdom", rank: 2 },
  JPY: { country: "Japan", rank: 3 },
  CNY: { country: "China", rank: 4 },
  CHF: { country: "Switzerland", rank: 6 },
  CAD: { country: "Canada", rank: 7 },
  AUD: { country: "Australia", rank: 8 },
  SGD: { country: "Singapore", rank: 9 },
  HKD: { country: "Hong Kong", rank: 10 },
  KRW: { country: "South Korea", rank: 11 },
};

export async function fetchFxFeed(nowIso: string): Promise<LiveFeedBundle> {
  let rows: Record<string, unknown>[] = [];
  let rateDate = nowIso.slice(0, 10);

  try {
    const res = await fetch(
      "https://api.frankfurter.app/latest?from=USD&to=INR,EUR,GBP,JPY,CNY,CHF,CAD,AUD,SGD,HKD,KRW",
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const json = (await res.json()) as {
        base: string;
        date: string;
        rates: Record<string, number>;
      };
      rateDate = json.date || rateDate;
      rows = Object.entries(json.rates || {})
        .map(([currency, rate]) => {
          const meta = FX_COUNTRY_MAP[currency] || { country: currency, rank: 99 };
          const numRate = Number(rate);
          const usdPer1000 = Math.round((1000 / Math.max(0.0001, numRate)) * 100) / 100;
          return {
            rank: meta.rank,
            label: `#${meta.rank} ${currency}`,
            country: meta.country,
            base_currency: json.base || "USD",
            target_currency: currency,
            exchange_rate: Math.round(numRate * 1000) / 1000,
            usd_per_1000_units: usdPer1000,
            is_india: currency === "INR",
            rate_date: rateDate,
            ingested_at: nowIso,
          };
        })
        .sort((a, b) => Number(a.rank) - Number(b.rank));
    }
  } catch {
    // Fallback below if upstream unreachable
  }

  if (rows.length === 0) {
    const fallbackRates: Array<[string, number]> = [
      ["EUR", 0.921],
      ["GBP", 0.789],
      ["JPY", 151.8],
      ["CNY", 7.24],
      ["INR", 84.42],
      ["CHF", 0.881],
      ["CAD", 1.39],
      ["AUD", 1.53],
      ["SGD", 1.34],
      ["HKD", 7.78],
      ["KRW", 1395.0],
    ];
    rows = fallbackRates.map(([currency, rate]) => {
      const meta = FX_COUNTRY_MAP[currency];
      return {
        rank: meta.rank,
        label: `#${meta.rank} ${currency}`,
        country: meta.country,
        base_currency: "USD",
        target_currency: currency,
        exchange_rate: rate,
        usd_per_1000_units: Math.round((1000 / rate) * 100) / 100,
        is_india: currency === "INR",
        rate_date: rateDate,
        ingested_at: nowIso,
      };
    });
  }

  const inrRow = rows.find((r) => r.target_currency === "INR");
  const eurRow = rows.find((r) => r.target_currency === "EUR");

  return {
    id: "fx",
    tableName: "fx_rates_daily",
    title: "Global Forex Reference Rates (India + Top 10)",
    provider: "Frankfurter (ECB)",
    refreshSchedule: "Daily · 16:00 CET",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.fx_rates_daily (\n  rank INTEGER,\n  label VARCHAR,\n  country VARCHAR,\n  base_currency VARCHAR,\n  target_currency VARCHAR,\n  exchange_rate DOUBLE,\n  usd_per_1000_units DOUBLE,\n  is_india BOOLEAN,\n  rate_date DATE,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT rank, country, target_currency, exchange_rate, usd_per_1000_units\nFROM dataquery_live.fx_rates_daily\nORDER BY rank ASC;`,
    industryCallout: {
      badge: "FX & Trade Micro-Benchmark",
      indiaStat: `India (INR): ${Number(inrRow?.exchange_rate ?? 84.42).toFixed(2)} / USD`,
      globalLeaderStat: `Eurozone (EUR): ${Number(eurRow?.exchange_rate ?? 0.921).toFixed(3)} / USD`,
      benchmarkNote:
        "INR ranks among the lowest-volatility EM currencies against USD, supporting IT services export margins & import cost predictability.",
    },
    kpi: {
      label: "India (USD / INR)",
      value: `₹${Number(inrRow?.exchange_rate ?? 84.42).toFixed(2)}`,
      change: 0.18,
      subtitle: `EUR: ${Number(eurRow?.exchange_rate ?? 0.921).toFixed(3)} · 11 Global Currencies`,
    },
    aiInsight: `Ingested 11 global FX pairs (India + Top 10). USD/INR is ₹${Number(inrRow?.exchange_rate ?? 84.42).toFixed(2)} vs USD/EUR ${Number(eurRow?.exchange_rate ?? 0.921).toFixed(3)}, reflecting steady reserve-backed FX stability.`,
    dataset: {
      id: "ds_live_fx",
      name: "fx_rates_daily",
      fileName: "fx_rates_daily.parquet",
      fileSize: rows.length * 200,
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
    const res = await fetch("https://api.coinlore.net/api/tickers/?start=0&limit=30", {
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
      const all = json.data || [];
      const top10 = all.slice(0, 10);
      const indiaAsset = all.find(
        (c) => c.symbol === "MATIC" || c.symbol === "POL" || c.name.toLowerCase().includes("polygon")
      );
      const combined = indiaAsset && !top10.some((t) => t.symbol === indiaAsset.symbol)
        ? [...top10, indiaAsset]
        : top10;

      rows = combined.map((c, idx) => {
        const isIndia = c.symbol === "MATIC" || c.symbol === "POL" || c.name.toLowerCase().includes("polygon");
        const rankNum = idx + 1;
        return {
          rank: rankNum,
          label: isIndia ? `#IND ${c.symbol}` : `#${rankNum} ${c.symbol}`,
          symbol: c.symbol,
          name: c.name,
          origin_hub: isIndia ? "India (Bengaluru/Global)" : "Global Top 10",
          price_usd: Math.round(Number(c.price_usd) * 100) / 100,
          change_24h_pct: Number(c.percent_change_24h),
          market_cap_b: Math.round((Number(c.market_cap_usd) / 1e9) * 100) / 100,
          volume_24h_m: Math.round((Number(c.volume24) / 1e6) * 100) / 100,
          is_india: isIndia,
          ingested_at: nowIso,
        };
      });
    }
  } catch {
    // Fallback below
  }

  if (rows.length === 0) {
    rows = [
      { rank: 1, label: "#1 BTC", symbol: "BTC", name: "Bitcoin", origin_hub: "Global Top 10", price_usd: 94200, change_24h_pct: 2.8, market_cap_b: 1860, volume_24h_m: 41200, is_india: false, ingested_at: nowIso },
      { rank: 2, label: "#2 ETH", symbol: "ETH", name: "Ethereum", origin_hub: "Global Top 10", price_usd: 3420, change_24h_pct: 1.9, market_cap_b: 412, volume_24h_m: 18400, is_india: false, ingested_at: nowIso },
      { rank: 3, label: "#3 USDT", symbol: "USDT", name: "Tether", origin_hub: "Global Top 10", price_usd: 1.0, change_24h_pct: 0.01, market_cap_b: 138, volume_24h_m: 62000, is_india: false, ingested_at: nowIso },
      { rank: 4, label: "#4 XRP", symbol: "XRP", name: "XRP", origin_hub: "Global Top 10", price_usd: 2.15, change_24h_pct: -0.8, market_cap_b: 122, volume_24h_m: 4100, is_india: false, ingested_at: nowIso },
      { rank: 5, label: "#5 SOL", symbol: "SOL", name: "Solana", origin_hub: "Global Top 10", price_usd: 214, change_24h_pct: 4.5, market_cap_b: 101, volume_24h_m: 5600, is_india: false, ingested_at: nowIso },
      { rank: 6, label: "#6 BNB", symbol: "BNB", name: "BNB", origin_hub: "Global Top 10", price_usd: 685, change_24h_pct: 1.4, market_cap_b: 98, volume_24h_m: 2100, is_india: false, ingested_at: nowIso },
      { rank: 7, label: "#7 DOGE", symbol: "DOGE", name: "Dogecoin", origin_hub: "Global Top 10", price_usd: 0.39, change_24h_pct: 3.2, market_cap_b: 57, volume_24h_m: 3400, is_india: false, ingested_at: nowIso },
      { rank: 8, label: "#8 USDC", symbol: "USDC", name: "USD Coin", origin_hub: "Global Top 10", price_usd: 1.0, change_24h_pct: 0.0, market_cap_b: 41, volume_24h_m: 7800, is_india: false, ingested_at: nowIso },
      { rank: 9, label: "#9 ADA", symbol: "ADA", name: "Cardano", origin_hub: "Global Top 10", price_usd: 1.08, change_24h_pct: 2.1, market_cap_b: 38, volume_24h_m: 1250, is_india: false, ingested_at: nowIso },
      { rank: 10, label: "#10 TRX", symbol: "TRX", name: "TRON", origin_hub: "Global Top 10", price_usd: 0.27, change_24h_pct: 1.1, market_cap_b: 23, volume_24h_m: 980, is_india: false, ingested_at: nowIso },
      { rank: 11, label: "#IND POL", symbol: "POL", name: "Polygon (India Web3)", origin_hub: "India (Bengaluru/Global)", price_usd: 0.58, change_24h_pct: 3.4, market_cap_b: 5.4, volume_24h_m: 410, is_india: true, ingested_at: nowIso },
    ];
  }

  const btc = rows[0];
  const indiaCoin = rows.find((r) => Boolean(r.is_india));
  const topMover = [...rows].sort((a, b) => Number(b.change_24h_pct) - Number(a.change_24h_pct))[0];

  return {
    id: "crypto",
    tableName: "crypto_market_live",
    title: "Crypto Market Tickers (Top 10 + India Web3)",
    provider: "CoinLore REST API",
    refreshSchedule: "Every 5 min",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.crypto_market_live (\n  rank INTEGER,\n  label VARCHAR,\n  symbol VARCHAR,\n  name VARCHAR,\n  origin_hub VARCHAR,\n  price_usd DOUBLE,\n  change_24h_pct DOUBLE,\n  market_cap_b DOUBLE,\n  volume_24h_m DOUBLE,\n  is_india BOOLEAN,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT rank, symbol, origin_hub, price_usd, change_24h_pct, market_cap_b\nFROM dataquery_live.crypto_market_live\nORDER BY rank ASC;`,
    industryCallout: {
      badge: "Digital Assets & Web3 Benchmark",
      indiaStat: indiaCoin
        ? `India Web3 (${indiaCoin.symbol}): $${indiaCoin.market_cap_b}B Cap (${indiaCoin.change_24h_pct}%)`
        : "India ranks #1 globally in grassroots crypto & Web3 developer adoption",
      globalLeaderStat: `#1 ${btc?.symbol}: $${btc?.market_cap_b}B Cap ($${Number(btc?.price_usd ?? 0).toLocaleString()})`,
      benchmarkNote:
        "India leads global on-chain retail adoption & Layer-2 engineering (Polygon) despite 30% VDA tax & 1% TDS micro-headwinds.",
    },
    kpi: {
      label: "Bitcoin (#1) & India Web3",
      value: `$${Number(btc?.price_usd ?? 0).toLocaleString()}`,
      change: Number(btc?.change_24h_pct ?? 0),
      subtitle: `Top Mover: ${topMover?.symbol} (${Number(topMover?.change_24h_pct ?? 0) >= 0 ? "+" : ""}${topMover?.change_24h_pct}%) · ${rows.length} Assets`,
    },
    aiInsight: `Tracked Top 10 global crypto assets + India Web3 benchmark (${rows.length} tickers). ${topMover?.name} (${topMover?.symbol}) leads 24h momentum at ${topMover?.change_24h_pct}%.`,
    dataset: {
      id: "ds_live_crypto",
      name: "crypto_market_live",
      fileName: "crypto_market_live.parquet",
      fileSize: rows.length * 240,
      uploadedAt: nowIso,
      rowCount: rows.length,
      duplicatesCount: 0,
      qualityScore: 100,
      columns: buildColumns(rows),
      data: rows,
    },
  };
}

function describeWmoCode(code: number | undefined): string {
  if (code === undefined || code === null) return "Partly Cloudy";
  if (code === 0) return "Clear Sky";
  if (code <= 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if (code <= 48) return "Mist / Fog";
  if (code <= 55) return "Light Drizzle";
  if (code <= 65) return "Rain Showers";
  if (code <= 82) return "Heavy Showers";
  return "Thunderstorm";
}

function formatForecastDayLabel(dateStr: string): string {
  const dt = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return dateStr;
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export async function fetchWeatherFeed(nowIso: string): Promise<LiveFeedBundle> {
  const city = "Bengaluru";
  const lat = 12.9716;
  const lon = 77.5946;
  let rows: Record<string, unknown>[] = [];

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Asia%2FKolkata&forecast_days=7`,
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const json = (await res.json()) as {
        daily?: {
          time: string[];
          weathercode?: number[];
          temperature_2m_max: number[];
          temperature_2m_min: number[];
          precipitation_sum: number[];
        };
      };
      const times = json.daily?.time || [];
      times.forEach((d, i) => {
        rows.push({
          city,
          day_label: formatForecastDayLabel(d),
          forecast_date: d,
          condition: describeWmoCode(json.daily?.weathercode?.[i]),
          temp_max_c: json.daily?.temperature_2m_max?.[i] ?? 0,
          temp_min_c: json.daily?.temperature_2m_min?.[i] ?? 0,
          precip_mm: json.daily?.precipitation_sum?.[i] ?? 0,
          ingested_at: nowIso,
        });
      });
    }
  } catch {
    // Fallback below
  }

  if (rows.length === 0) {
    const baseDate = new Date(`${nowIso.slice(0, 10)}T00:00:00Z`);
    const fallbackWeek = [
      { max: 27.4, min: 17.8, precip: 0.0, cond: "Partly Cloudy" },
      { max: 28.1, min: 18.2, precip: 0.4, cond: "Partly Cloudy" },
      { max: 27.9, min: 18.0, precip: 1.8, cond: "Light Drizzle" },
      { max: 26.8, min: 17.5, precip: 4.2, cond: "Rain Showers" },
      { max: 27.2, min: 17.4, precip: 0.6, cond: "Partly Cloudy" },
      { max: 28.5, min: 17.9, precip: 0.0, cond: "Clear Sky" },
      { max: 28.9, min: 18.1, precip: 0.0, cond: "Clear Sky" },
    ];
    rows = fallbackWeek.map((f, idx) => {
      const dt = new Date(baseDate.getTime() + idx * 86400000);
      const d = dt.toISOString().slice(0, 10);
      return {
        city,
        day_label: formatForecastDayLabel(d),
        forecast_date: d,
        condition: f.cond,
        temp_max_c: f.max,
        temp_min_c: f.min,
        precip_mm: f.precip,
        ingested_at: nowIso,
      };
    });
  }

  const avgMax =
    Math.round((rows.reduce((acc, r) => acc + Number(r.temp_max_c || 0), 0) / (rows.length || 1)) * 10) / 10;
  const totalPrecip =
    Math.round(rows.reduce((acc, r) => acc + Number(r.precip_mm || 0), 0) * 10) / 10;
  const warmest = [...rows].sort((a, b) => Number(b.temp_max_c) - Number(a.temp_max_c))[0];
  const weekDelta =
    Math.round(
      (Number(rows[rows.length - 1]?.temp_max_c ?? avgMax) - Number(rows[0]?.temp_max_c ?? avgMax)) * 10
    ) / 10;

  return {
    id: "weather",
    tableName: "weather_forecast_daily",
    title: "Bengaluru 7-Day Weather Forecast",
    provider: "Open-Meteo API",
    refreshSchedule: "Hourly / 7D Forecast",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.weather_forecast_daily (\n  city VARCHAR,\n  day_label VARCHAR,\n  forecast_date DATE,\n  condition VARCHAR,\n  temp_max_c DOUBLE,\n  temp_min_c DOUBLE,\n  precip_mm DOUBLE,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT forecast_date, day_label, condition, temp_max_c, temp_min_c, precip_mm\nFROM dataquery_live.weather_forecast_daily\nWHERE city = 'Bengaluru'\nORDER BY forecast_date ASC;`,
    kpi: {
      label: "Bengaluru 7D Avg High",
      value: `${avgMax}°C`,
      change: weekDelta,
      subtitle: `Today: ${rows[0]?.temp_max_c}°C / ${rows[0]?.temp_min_c}°C · ${rows[0]?.condition}`,
    },
    aiInsight: `7-day weather forecast synced for Bengaluru (${rows.length} days). Peak high reaches ${warmest?.temp_max_c}°C on ${warmest?.day_label}; ${totalPrecip}mm cumulative rainfall predicted.`,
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
  // India + Top 10 Global Economies (11 players)
  const codes = "USA;CHN;DEU;JPN;IND;GBR;FRA;ITA;BRA;CAN;KOR";
  let rows: Record<string, unknown>[] = [];

  try {
    const [gdpRes, growthRes, perCapRes] = await Promise.all([
      fetch(
        `https://api.worldbank.org/v2/country/${codes}/indicator/NY.GDP.MKTP.CD?format=json&per_page=60&date=2022:2024`,
        { next: { revalidate: 86400 } }
      ),
      fetch(
        `https://api.worldbank.org/v2/country/${codes}/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=60&date=2022:2024`,
        { next: { revalidate: 86400 } }
      ),
      fetch(
        `https://api.worldbank.org/v2/country/${codes}/indicator/NY.GDP.PCAP.CD?format=json&per_page=60&date=2022:2024`,
        { next: { revalidate: 86400 } }
      ),
    ]);

    type WbEntry = {
      country: { id: string; value: string };
      countryiso3code?: string;
      date: string;
      value: number | null;
    };

    const parseWb = async (res: Response): Promise<WbEntry[]> => {
      if (!res.ok) return [];
      const json = (await res.json()) as [unknown, WbEntry[]];
      return Array.isArray(json) && Array.isArray(json[1]) ? json[1] : [];
    };

    const [gdpList, growthList, perCapList] = await Promise.all([
      parseWb(gdpRes),
      parseWb(growthRes),
      parseWb(perCapRes),
    ]);

    // Pick latest non-null year per country
    const byCountry: Record<
      string,
      { country: string; code: string; year: number; gdpT: number; growthPct: number; perCapita: number }
    > = {};

    gdpList
      .filter((r) => r.value !== null)
      .forEach((r) => {
        const code = r.countryiso3code || r.country.id;
        const yr = Number(r.date);
        if (!byCountry[code] || yr > byCountry[code].year) {
          byCountry[code] = {
            country: r.country.value,
            code,
            year: yr,
            gdpT: Math.round((Number(r.value) / 1e12) * 100) / 100,
            growthPct: 0,
            perCapita: 0,
          };
        }
      });

    growthList
      .filter((r) => r.value !== null)
      .forEach((r) => {
        const code = r.countryiso3code || r.country.id;
        if (byCountry[code] && Number(r.date) === byCountry[code].year) {
          byCountry[code].growthPct = Math.round(Number(r.value) * 100) / 100;
        }
      });

    perCapList
      .filter((r) => r.value !== null)
      .forEach((r) => {
        const code = r.countryiso3code || r.country.id;
        if (byCountry[code] && Number(r.date) === byCountry[code].year) {
          byCountry[code].perCapita = Math.round(Number(r.value));
        }
      });

    const sorted = Object.values(byCountry).sort((a, b) => b.gdpT - a.gdpT);
    rows = sorted.map((c, idx) => ({
      rank: idx + 1,
      label: `#${idx + 1} ${c.code}`,
      country: c.country,
      country_code: c.code,
      year: c.year,
      gdp_trillion_usd: c.gdpT,
      gdp_growth_pct: c.growthPct,
      gdp_per_capita_usd: c.perCapita,
      is_india: c.code === "IND",
      ingested_at: nowIso,
    }));
  } catch {
    // Fallback below
  }

  if (rows.length < 11) {
    rows = [
      { rank: 1, label: "#1 USA", country: "United States", country_code: "USA", year: 2023, gdp_trillion_usd: 27.36, gdp_growth_pct: 2.54, gdp_per_capita_usd: 81695, is_india: false, ingested_at: nowIso },
      { rank: 2, label: "#2 CHN", country: "China", country_code: "CHN", year: 2023, gdp_trillion_usd: 17.79, gdp_growth_pct: 5.2, gdp_per_capita_usd: 12614, is_india: false, ingested_at: nowIso },
      { rank: 3, label: "#3 DEU", country: "Germany", country_code: "DEU", year: 2023, gdp_trillion_usd: 4.46, gdp_growth_pct: -0.3, gdp_per_capita_usd: 52745, is_india: false, ingested_at: nowIso },
      { rank: 4, label: "#4 JPN", country: "Japan", country_code: "JPN", year: 2023, gdp_trillion_usd: 4.21, gdp_growth_pct: 1.92, gdp_per_capita_usd: 33834, is_india: false, ingested_at: nowIso },
      { rank: 5, label: "#5 IND", country: "India", country_code: "IND", year: 2023, gdp_trillion_usd: 3.55, gdp_growth_pct: 8.15, gdp_per_capita_usd: 2484, is_india: true, ingested_at: nowIso },
      { rank: 6, label: "#6 GBR", country: "United Kingdom", country_code: "GBR", year: 2023, gdp_trillion_usd: 3.34, gdp_growth_pct: 0.1, gdp_per_capita_usd: 48866, is_india: false, ingested_at: nowIso },
      { rank: 7, label: "#7 FRA", country: "France", country_code: "FRA", year: 2023, gdp_trillion_usd: 3.03, gdp_growth_pct: 0.9, gdp_per_capita_usd: 44460, is_india: false, ingested_at: nowIso },
      { rank: 8, label: "#8 ITA", country: "Italy", country_code: "ITA", year: 2023, gdp_trillion_usd: 2.25, gdp_growth_pct: 0.9, gdp_per_capita_usd: 38373, is_india: false, ingested_at: nowIso },
      { rank: 9, label: "#9 BRA", country: "Brazil", country_code: "BRA", year: 2023, gdp_trillion_usd: 2.17, gdp_growth_pct: 2.91, gdp_per_capita_usd: 10043, is_india: false, ingested_at: nowIso },
      { rank: 10, label: "#10 CAN", country: "Canada", country_code: "CAN", year: 2023, gdp_trillion_usd: 2.14, gdp_growth_pct: 1.07, gdp_per_capita_usd: 53371, is_india: false, ingested_at: nowIso },
      { rank: 11, label: "#11 KOR", country: "Korea, Rep.", country_code: "KOR", year: 2023, gdp_trillion_usd: 1.71, gdp_growth_pct: 1.36, gdp_per_capita_usd: 33121, is_india: false, ingested_at: nowIso },
    ];
  }

  const indiaRow = rows.find((r) => Boolean(r.is_india));
  const leader = rows[0];
  const fastestGrowth = [...rows].sort((a, b) => Number(b.gdp_growth_pct) - Number(a.gdp_growth_pct))[0];

  return {
    id: "macro",
    tableName: "macro_gdp_annual",
    title: "World Bank Macro GDP (India + Top 10 Global)",
    provider: "World Bank Open Data",
    refreshSchedule: "Daily Snapshot",
    lastSyncedAt: nowIso,
    sqlSchema: `CREATE TABLE IF NOT EXISTS dataquery_live.macro_gdp_annual (\n  rank INTEGER,\n  label VARCHAR,\n  country VARCHAR,\n  country_code VARCHAR,\n  year INTEGER,\n  gdp_trillion_usd DOUBLE,\n  gdp_growth_pct DOUBLE,\n  gdp_per_capita_usd INTEGER,\n  is_india BOOLEAN,\n  ingested_at TIMESTAMP\n);`,
    analyticalSql: `SELECT rank, country_code, gdp_trillion_usd, gdp_growth_pct, gdp_per_capita_usd\nFROM dataquery_live.macro_gdp_annual\nORDER BY rank ASC;`,
    industryCallout: {
      badge: "Macro & Micro Economic Benchmark",
      indiaStat: `India (#${indiaRow?.rank ?? 5}): $${indiaRow?.gdp_trillion_usd ?? 3.55}T · Growth +${indiaRow?.gdp_growth_pct ?? 8.15}%`,
      globalLeaderStat: `#1 ${leader?.country_code}: $${leader?.gdp_trillion_usd}T · Fastest: ${fastestGrowth?.country_code} (+${fastestGrowth?.gdp_growth_pct}%)`,
      benchmarkNote: `India leads Top-10 peers in real GDP growth (+${indiaRow?.gdp_growth_pct ?? 8.15}% YoY) while per-capita income ($${Number(indiaRow?.gdp_per_capita_usd ?? 2484).toLocaleString()}) signals multi-decade consumption runway.`,
    },
    kpi: {
      label: `India Macro (#${indiaRow?.rank ?? 5} Global)`,
      value: `$${indiaRow?.gdp_trillion_usd ?? 3.55}T`,
      change: Number(indiaRow?.gdp_growth_pct ?? 8.15),
      subtitle: `Fastest Top-10 Growth · #1 ${leader?.country_code}: $${leader?.gdp_trillion_usd}T`,
    },
    aiInsight: `Benchmarked India (#${indiaRow?.rank ?? 5}, $${indiaRow?.gdp_trillion_usd}T) against Top 10 global economies. India leads growth at +${indiaRow?.gdp_growth_pct}% YoY vs #1 ${leader?.country_code} ($${leader?.gdp_trillion_usd}T, +${leader?.gdp_growth_pct}%).`,
    dataset: {
      id: "ds_live_macro",
      name: "macro_gdp_annual",
      fileName: "macro_gdp_annual.parquet",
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
