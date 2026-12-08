export type RateSource = "open.er-api" | "currency-api-cdn" | "fallback-seed";

export type ThemePreference = "system" | "light" | "dark";

export interface CurrencyMeta {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface RatesApiResponse {
  base: "USD";
  rates: Record<string, number>;
  updatedAt: string;
  providerUpdatedAt: string;
  source: RateSource;
}

export interface RatesApiErrorResponse {
  error: string;
}
