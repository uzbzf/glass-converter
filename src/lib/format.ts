function groupThousands(integerDigits: string): string {
  return integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export interface FormatAmountOptions {
  minDecimals?: number;
  maxDecimals?: number;
}

export function formatAmount(
  value: number,
  options?: FormatAmountOptions
): string {
  if (!Number.isFinite(value)) {
    return "0.00";
  }

  const isNegative = value < 0;
  const abs = Math.abs(value);

  if (abs === 0) {
    const zeroDecimals = options?.minDecimals ?? 0;
    return zeroDecimals > 0 ? `0.${"0".repeat(zeroDecimals)}` : "0";
  }

  let minDecimals = options?.minDecimals;
  let maxDecimals = options?.maxDecimals;

  if (minDecimals === undefined || maxDecimals === undefined) {
    if (abs >= 1) {
      minDecimals = minDecimals ?? 2;
      maxDecimals = maxDecimals ?? 2;
    } else if (abs >= 0.01) {
      minDecimals = minDecimals ?? 2;
      maxDecimals = maxDecimals ?? 4;
    } else {
      minDecimals = minDecimals ?? 2;
      maxDecimals = maxDecimals ?? 6;
    }
  }

  const safeMax = Math.max(minDecimals, maxDecimals);
  const fixed = abs.toFixed(safeMax);
  const [rawInt = "0", rawDec = ""] = fixed.split(".");

  let trimmedDec = rawDec;
  while (trimmedDec.length > minDecimals && trimmedDec.endsWith("0")) {
    trimmedDec = trimmedDec.slice(0, -1);
  }

  const formattedInt = groupThousands(rawInt);
  const sign = isNegative ? "-" : "";

  return trimmedDec.length > 0
    ? `${sign}${formattedInt}.${trimmedDec}`
    : `${sign}${formattedInt}`;
}

export function formatInteger(value: number): string {
  if (!Number.isFinite(value)) {
    return "0";
  }
  const rounded = Math.round(Math.abs(value));
  const prefix = value < 0 ? "-" : "";
  return `${prefix}${groupThousands(String(rounded))}`;
}

export function sanitizeNumericInput(raw: string): string {
  const normalized = raw.replace(/,/g, ".").replace(/\s+/g, "");
  if (normalized === "") {
    return "";
  }

  let cleaned = "";
  let hasDot = false;

  for (const ch of normalized) {
    if (ch >= "0" && ch <= "9") {
      cleaned += ch;
    } else if (ch === "." && !hasDot) {
      cleaned += ".";
      hasDot = true;
    }
  }

  if (cleaned === "") {
    return "";
  }

  if (cleaned.startsWith(".")) {
    cleaned = `0${cleaned}`;
  }

  const [intPart = "0", decPart] = cleaned.split(".");
  const strippedInt =
    intPart.length > 1 ? intPart.replace(/^0+(?=\d)/, "") : intPart;
  const cappedInt = strippedInt.slice(0, 12);

  if (decPart === undefined) {
    return cappedInt;
  }

  return `${cappedInt}.${decPart.slice(0, 6)}`;
}

export function formatInputDisplay(cleanNumeric: string): string {
  if (!cleanNumeric) {
    return "";
  }

  const hasDot = cleanNumeric.includes(".");
  const [intPart = "0", decPart = ""] = cleanNumeric.split(".");
  const groupedInt = groupThousands(intPart);

  return hasDot ? `${groupedInt}.${decPart}` : groupedInt;
}

export function parseNumericInput(input: string): number {
  const cleaned = sanitizeNumericInput(input);
  if (!cleaned || cleaned === ".") {
    return 0;
  }
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatTimeRu(isoTimestamp: string): string {
  if (!isoTimestamp) {
    return "—:—";
  }
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return "—:—";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatDateTimeRu(isoTimestamp: string): string {
  if (!isoTimestamp) {
    return "Неизвестно";
  }
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return "Неизвестно";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
