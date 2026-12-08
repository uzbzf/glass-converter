import { isSupportedCurrencyCode } from "@/lib/currencies";
import type { RatesApiResponse } from "@/types/currency";

export const PRIMARY_RATES_URL = "https://open.er-api.com/v6/latest/USD";
export const FALLBACK_RATES_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json";
export const RATES_REVALIDATE_SECONDS = 300;

interface OpenErApiShape {
  result?: unknown;
  time_last_update_utc?: unknown;
  time_last_update_unix?: unknown;
  rates?: unknown;
}

interface FawazCurrencyApiShape {
  date?: unknown;
  usd?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractValidRates(rawRates: Record<string, unknown>): Record<string, number> {
  const normalized: Record<string, number> = { USD: 1 };

  for (const [rawCode, rawValue] of Object.entries(rawRates)) {
    const upperCode = rawCode.toUpperCase();
    if (
      typeof rawValue === "number" &&
      Number.isFinite(rawValue) &&
      rawValue > 0 &&
      isSupportedCurrencyCode(upperCode)
    ) {
      normalized[upperCode] = rawValue;
    }
  }

  normalized.USD = 1;
  return normalized;
}

function parseHeaderTimestamp(response: Response): string {
  const headerValue =
    response.headers.get("last-modified") ?? response.headers.get("date");
  if (!headerValue) {
    return "";
  }
  const parsed = new Date(headerValue);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString();
}

async function fetchFromPrimary(): Promise<RatesApiResponse> {
  const response = await fetch(PRIMARY_RATES_URL);

  if (!response.ok) {
    throw new Error(`Основной источник вернул статус ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!isRecord(payload)) {
    throw new Error("Некорректный формат ответа основного источника");
  }

  const data = payload as OpenErApiShape;
  if (data.result !== "success" || !isRecord(data.rates)) {
    throw new Error("Основной источник не вернул таблицу курсов");
  }

  const rates = extractValidRates(data.rates);
  if (!rates.UZS || !rates.EUR) {
    throw new Error("Неполный набор валют в основном источнике");
  }

  let providerIso = "";

  if (
    typeof data.time_last_update_unix === "number" &&
    Number.isFinite(data.time_last_update_unix)
  ) {
    providerIso = new Date(data.time_last_update_unix * 1000).toISOString();
  } else if (typeof data.time_last_update_utc === "string") {
    const parsed = new Date(data.time_last_update_utc);
    if (!Number.isNaN(parsed.getTime())) {
      providerIso = parsed.toISOString();
    }
  }

  if (!providerIso) {
    providerIso = parseHeaderTimestamp(response);
  }

  return {
    base: "USD",
    rates,
    updatedAt: providerIso,
    providerUpdatedAt: providerIso,
    source: "open.er-api",
  };
}

async function fetchFromFallback(): Promise<RatesApiResponse> {
  const response = await fetch(FALLBACK_RATES_URL);

  if (!response.ok) {
    throw new Error(`Резервный источник вернул статус ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!isRecord(payload)) {
    throw new Error("Некорректный формат ответа резервного источника");
  }

  const data = payload as FawazCurrencyApiShape;
  if (!isRecord(data.usd)) {
    throw new Error("Резервный источник не содержит курсов к USD");
  }

  const rates = extractValidRates(data.usd);
  if (!rates.UZS || !rates.EUR) {
    throw new Error("Неполный набор валют в резервном источнике");
  }

  let providerIso = "";

  if (typeof data.date === "string") {
    const parsed = new Date(data.date);
    if (!Number.isNaN(parsed.getTime())) {
      providerIso = parsed.toISOString();
    }
  }

  if (!providerIso) {
    providerIso = parseHeaderTimestamp(response);
  }

  return {
    base: "USD",
    rates,
    updatedAt: providerIso,
    providerUpdatedAt: providerIso,
    source: "currency-api-cdn",
  };
}

export async function fetchExchangeRates(): Promise<RatesApiResponse> {
  try {
    return await fetchFromPrimary();
  } catch {
    return await fetchFromFallback();
  }
}

export function convertCurrency(
  amount: number,
  fromCode: string,
  toCode: string,
  rates: Readonly<Record<string, number>>
): number {
  if (!Number.isFinite(amount) || amount === 0) {
    return 0;
  }
  if (fromCode === toCode) {
    return amount;
  }

  const fromRate = rates[fromCode];
  const toRate = rates[toCode];

  if (!fromRate || !toRate || fromRate <= 0) {
    return 0;
  }

  return (amount / fromRate) * toRate;
}

export const SEED_FALLBACK_RATES: Readonly<Record<string, number>> = {
  USD: 1,
  UZS: 12850.5,
  EUR: 0.924,
  RUB: 98.6,
  GBP: 0.788,
  KZT: 512.4,
  TRY: 35.85,
  AED: 3.6725,
  CNY: 7.24,
  JPY: 152.3,
  CHF: 0.882,
  KRW: 1415.0,
  KGS: 87.4,
  TJS: 10.92,
  AZN: 1.7,
  GEL: 2.78,
};
