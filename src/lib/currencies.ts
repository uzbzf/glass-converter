import type { CurrencyMeta } from "@/types/currency";

export const QUICK_CURRENCY_CODES = [
  "USD",
  "UZS",
  "EUR",
  "RUB",
  "GBP",
  "KZT",
  "TRY",
  "AED",
] as const;

export const POPULAR_UZS_BASE_CODES = ["USD", "EUR", "RUB"] as const;

export const QUICK_AMOUNTS = [10, 50, 100, 500, 1000] as const;

export const CURRENCY_CATALOG: Readonly<Record<string, CurrencyMeta>> = {
  USD: { code: "USD", name: "Доллар США", symbol: "$", flag: "🇺🇸" },
  UZS: { code: "UZS", name: "Узбекский сум", symbol: "сўм", flag: "🇺🇿" },
  EUR: { code: "EUR", name: "Евро", symbol: "€", flag: "🇪🇺" },
  RUB: { code: "RUB", name: "Российский рубль", symbol: "₽", flag: "🇷🇺" },
  GBP: { code: "GBP", name: "Британский фунт", symbol: "£", flag: "🇬🇧" },
  KZT: { code: "KZT", name: "Казахстанский тенге", symbol: "₸", flag: "🇰🇿" },
  TRY: { code: "TRY", name: "Турецкая лира", symbol: "₺", flag: "🇹🇷" },
  AED: { code: "AED", name: "Дирхам ОАЭ", symbol: "د.إ", flag: "🇦🇪" },
  CNY: { code: "CNY", name: "Китайский юань", symbol: "¥", flag: "🇨🇳" },
  JPY: { code: "JPY", name: "Японская иена", symbol: "¥", flag: "🇯🇵" },
  CHF: { code: "CHF", name: "Швейцарский франк", symbol: "₣", flag: "🇨🇭" },
  KRW: { code: "KRW", name: "Южнокорейская вона", symbol: "₩", flag: "🇰🇷" },
  KGS: { code: "KGS", name: "Киргизский сом", symbol: "сом", flag: "🇰🇬" },
  TJS: { code: "TJS", name: "Таджикский сомони", symbol: "смн", flag: "🇹🇯" },
  TMT: { code: "TMT", name: "Туркменский манат", symbol: "m", flag: "🇹🇲" },
  AZN: { code: "AZN", name: "Азербайджанский манат", symbol: "₼", flag: "🇦🇿" },
  AMD: { code: "AMD", name: "Армянский драм", symbol: "֏", flag: "🇦🇲" },
  GEL: { code: "GEL", name: "Грузинский лари", symbol: "₾", flag: "🇬🇪" },
  BYN: { code: "BYN", name: "Белорусский рубль", symbol: "Br", flag: "🇧🇾" },
  UAH: { code: "UAH", name: "Украинская гривна", symbol: "₴", flag: "🇺🇦" },
  MDL: { code: "MDL", name: "Молдавский лей", symbol: "L", flag: "🇲🇩" },
  PLN: { code: "PLN", name: "Польский злотый", symbol: "zł", flag: "🇵🇱" },
  CZK: { code: "CZK", name: "Чешская крона", symbol: "Kč", flag: "🇨🇿" },
  HUF: { code: "HUF", name: "Венгерский форинт", symbol: "Ft", flag: "🇭🇺" },
  RON: { code: "RON", name: "Румынский лей", symbol: "lei", flag: "🇷🇴" },
  BGN: { code: "BGN", name: "Болгарский лев", symbol: "лв", flag: "🇧🇬" },
  RSD: { code: "RSD", name: "Сербский динар", symbol: "дин.", flag: "🇷🇸" },
  ALL: { code: "ALL", name: "Албанский лек", symbol: "L", flag: "🇦🇱" },
  BAM: { code: "BAM", name: "Конвертируемая марка", symbol: "KM", flag: "🇧🇦" },
  MKD: { code: "MKD", name: "Македонский денар", symbol: "ден", flag: "🇲🇰" },
  SEK: { code: "SEK", name: "Шведская крона", symbol: "kr", flag: "🇸🇪" },
  NOK: { code: "NOK", name: "Норвежская крона", symbol: "kr", flag: "🇳🇴" },
  DKK: { code: "DKK", name: "Датская крона", symbol: "kr", flag: "🇩🇰" },
  ISK: { code: "ISK", name: "Исландская крона", symbol: "kr", flag: "🇮🇸" },
  CAD: { code: "CAD", name: "Канадский доллар", symbol: "C$", flag: "🇨🇦" },
  AUD: { code: "AUD", name: "Австралийский доллар", symbol: "A$", flag: "🇦🇺" },
  NZD: { code: "NZD", name: "Новозеландский доллар", symbol: "NZ$", flag: "🇳🇿" },
  SGD: { code: "SGD", name: "Сингапурский доллар", symbol: "S$", flag: "🇸🇬" },
  HKD: { code: "HKD", name: "Гонконгский доллар", symbol: "HK$", flag: "🇭🇰" },
  TWD: { code: "TWD", name: "Тайваньский доллар", symbol: "NT$", flag: "🇹🇼" },
  INR: { code: "INR", name: "Индийская рупия", symbol: "₹", flag: "🇮🇳" },
  PKR: { code: "PKR", name: "Пакистанская рупия", symbol: "₨", flag: "🇵🇰" },
  BDT: { code: "BDT", name: "Бангладешская така", symbol: "৳", flag: "🇧🇩" },
  LKR: { code: "LKR", name: "Шри-ланкийская рупия", symbol: "Rs", flag: "🇱🇰" },
  NPR: { code: "NPR", name: "Непальская рупия", symbol: "Rs", flag: "🇳🇵" },
  MNT: { code: "MNT", name: "Монгольский тугрик", symbol: "₮", flag: "🇲🇳" },
  AFN: { code: "AFN", name: "Афгани", symbol: "؋", flag: "🇦🇫" },
  THB: { code: "THB", name: "Тайский бат", symbol: "฿", flag: "🇹🇭" },
  VND: { code: "VND", name: "Вьетнамский донг", symbol: "₫", flag: "🇻🇳" },
  IDR: { code: "IDR", name: "Индонезийская рупия", symbol: "Rp", flag: "🇮🇩" },
  MYR: { code: "MYR", name: "Малайзийский ринггит", symbol: "RM", flag: "🇲🇾" },
  PHP: { code: "PHP", name: "Филиппинское песо", symbol: "₱", flag: "🇵🇭" },
  SAR: { code: "SAR", name: "Саудовский риял", symbol: "﷼", flag: "🇸🇦" },
  QAR: { code: "QAR", name: "Катарский риал", symbol: "﷼", flag: "🇶🇦" },
  KWD: { code: "KWD", name: "Кувейтский динар", symbol: "د.ك", flag: "🇰🇼" },
  BHD: { code: "BHD", name: "Бахрейнский динар", symbol: ".د.ب", flag: "🇧🇭" },
  OMR: { code: "OMR", name: "Оманский риал", symbol: "﷼", flag: "🇴🇲" },
  JOD: { code: "JOD", name: "Иорданский динар", symbol: "JD", flag: "🇯🇴" },
  IQD: { code: "IQD", name: "Иракский динар", symbol: "ع.د", flag: "🇮🇶" },
  IRR: { code: "IRR", name: "Иранский риал", symbol: "﷼", flag: "🇮🇷" },
  ILS: { code: "ILS", name: "Израильский шекель", symbol: "₪", flag: "🇮🇱" },
  EGP: { code: "EGP", name: "Египетский фунт", symbol: "E£", flag: "🇪🇬" },
  MAD: { code: "MAD", name: "Марокканский дирхам", symbol: "DH", flag: "🇲🇦" },
  DZD: { code: "DZD", name: "Алжирский динар", symbol: "DA", flag: "🇩🇿" },
  TND: { code: "TND", name: "Тунисский динар", symbol: "DT", flag: "🇹🇳" },
  NGN: { code: "NGN", name: "Нигерийская найра", symbol: "₦", flag: "🇳🇬" },
  KES: { code: "KES", name: "Кенийский шиллинг", symbol: "KSh", flag: "🇰🇪" },
  GHS: { code: "GHS", name: "Ганский седи", symbol: "₵", flag: "🇬🇭" },
  SLE: { code: "SLE", name: "Леоне Сьерра-Леоне", symbol: "Le", flag: "🇸🇱" },
  ZAR: { code: "ZAR", name: "Южноафриканский рэнд", symbol: "R", flag: "🇿🇦" },
  BRL: { code: "BRL", name: "Бразильский реал", symbol: "R$", flag: "🇧🇷" },
  MXN: { code: "MXN", name: "Мексиканское песо", symbol: "Mex$", flag: "🇲🇽" },
  ARS: { code: "ARS", name: "Аргентинское песо", symbol: "$", flag: "🇦🇷" },
  CLP: { code: "CLP", name: "Чилийское песо", symbol: "$", flag: "🇨🇱" },
  COP: { code: "COP", name: "Колумбийское песо", symbol: "$", flag: "🇨🇴" },
  PEN: { code: "PEN", name: "Перуанский соль", symbol: "S/", flag: "🇵🇪" },
  UYU: { code: "UYU", name: "Уругвайское песо", symbol: "$U", flag: "🇺🇾" },
};

const ISO_4217_CURRENCY_CODES: ReadonlySet<string> = new Set<string>([
  ...Object.keys(CURRENCY_CATALOG),
  "AED", "AFN", "ALL", "AMD", "ANG", "AOA", "ARS", "AUD", "AWG", "AZN",
  "BAM", "BBD", "BDT", "BGN", "BHD", "BIF", "BMD", "BND", "BOB", "BRL",
  "BSD", "BTN", "BWP", "BYN", "BZD", "CAD", "CDF", "CHF", "CLP", "CNY",
  "COP", "CRC", "CUP", "CVE", "CZK", "DJF", "DKK", "DOP", "DZD", "EGP",
  "ERN", "ETB", "EUR", "FJD", "FKP", "FOK", "GBP", "GEL", "GGP", "GHS",
  "GIP", "GMD", "GNF", "GTQ", "GYD", "HKD", "HNL", "HRK", "HTG", "HUF",
  "IDR", "ILS", "IMP", "INR", "IQD", "IRR", "ISK", "JEP", "JMD", "JOD",
  "JPY", "KES", "KGS", "KHR", "KID", "KMF", "KRW", "KWD", "KYD", "KZT",
  "LAK", "LBP", "LKR", "LRD", "LSL", "LYD", "MAD", "MDL", "MGA", "MKD",
  "MMK", "MNT", "MOP", "MRU", "MUR", "MVR", "MWK", "MXN", "MYR", "MZN",
  "NAD", "NGN", "NIO", "NOK", "NPR", "NZD", "OMR", "PAB", "PEN", "PGK",
  "PHP", "PKR", "PLN", "PYG", "QAR", "RON", "RSD", "RUB", "RWF", "SAR",
  "SBD", "SCR", "SDG", "SEK", "SGD", "SHP", "SLE", "SLL", "SOS", "SRD",
  "SSP", "STN", "SYP", "SZL", "THB", "TJS", "TMT", "TND", "TOP", "TRY",
  "TTD", "TVD", "TWD", "TZS", "UAH", "UGX", "USD", "UYU", "UZS", "VES",
  "VND", "VUV", "WST", "XAF", "XCD", "XDR", "XOF", "XPF", "YER", "ZAR",
  "ZMW", "ZWL",
]);

const fallbackMetaCache = new Map<string, CurrencyMeta>();

export function isSupportedCurrencyCode(code: string): boolean {
  const upper = code.toUpperCase();
  return ISO_4217_CURRENCY_CODES.has(upper);
}

export function getCurrencyMeta(code: string): CurrencyMeta {
  const upper = code.toUpperCase();
  const catalogMatch = CURRENCY_CATALOG[upper];
  if (catalogMatch) {
    return catalogMatch;
  }

  const cached = fallbackMetaCache.get(upper);
  if (cached) {
    return cached;
  }

  const fallbackMeta: CurrencyMeta = {
    code: upper,
    name: upper,
    symbol: upper,
    flag: "🌐",
  };
  fallbackMetaCache.set(upper, fallbackMeta);
  return fallbackMeta;
}

export function sortCurrencyCodes(codes: readonly string[]): string[] {
  const priorityOrder = new Map<string, number>(
    QUICK_CURRENCY_CODES.map((code, index) => [code, index])
  );

  return [...codes].sort((a, b) => {
    const priorityA = priorityOrder.get(a);
    const priorityB = priorityOrder.get(b);
    if (priorityA !== undefined && priorityB !== undefined) {
      return priorityA - priorityB;
    }
    if (priorityA !== undefined) {
      return -1;
    }
    if (priorityB !== undefined) {
      return 1;
    }
    return a < b ? -1 : a > b ? 1 : 0;
  });
}
