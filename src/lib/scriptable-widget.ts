export function buildScriptableWidgetCode(baseOrigin: string): string {
  const cleanOrigin = baseOrigin.replace(/\/+$/, "");
  const endpoint = `${cleanOrigin}/api/rates`;

  return `// Виджет «Liquid Glass Курсы» для iOS Scriptable
// Источник: ${endpoint}

const API_URL = "${endpoint}";
const CACHE_FILE = "liquid_glass_rates_cache.json";
const PAIRS = [
  { code: "USD", flag: "🇺🇸", label: "Доллар" },
  { code: "EUR", flag: "🇪🇺", label: "Евро" },
  { code: "RUB", flag: "🇷🇺", label: "Рубль" },
];

const fm = FileManager.local();
const cachePath = fm.joinPath(fm.documentsDirectory(), CACHE_FILE);

function formatSpaceNumber(num) {
  const fixed = Number(num).toFixed(2);
  const [intPart, decPart] = fixed.split(".");
  const grouped = intPart.replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ");
  return \`\${grouped}.\${decPart}\`;
}

async function loadRates() {
  try {
    const req = new Request(API_URL);
    req.timeoutInterval = 8;
    const json = await req.loadJSON();
    if (json && json.rates && json.rates.UZS) {
      fm.writeString(cachePath, JSON.stringify(json));
      return { data: json, offline: false };
    }
  } catch (e) {
    // Переходим к локальному кэшу при отсутствии сети
  }

  if (fm.fileExists(cachePath)) {
    const cached = JSON.parse(fm.readString(cachePath));
    return { data: cached, offline: true };
  }
  return null;
}

const payload = await loadRates();
const widget = new ListWidget();
widget.setPadding(14, 16, 14, 16);

const gradient = new LinearGradient();
gradient.locations = [0, 0.55, 1];
gradient.colors = [
  new Color("#18181a"),
  new Color("#0e0e10"),
  new Color("#060607"),
];
widget.backgroundGradient = gradient;
widget.url = "${cleanOrigin}";

const header = widget.addStack();
header.layoutHorizontally();
header.centerAlignContent();

const title = header.addText("Курсы к UZS");
title.font = Font.semiboldSystemFont(13);
title.textColor = new Color("#98989f");

header.addSpacer();

const dot = header.addText(payload && !payload.offline ? "● Актуально" : "● Кэш");
dot.font = Font.mediumSystemFont(10);
dot.textColor = new Color("#ff9f0a");

widget.addSpacer(10);

if (!payload) {
  const err = widget.addText("Нет данных. Проверьте интернет.");
  err.font = Font.systemFont(12);
  err.textColor = new Color("#ff9f0a");
} else {
  const uzsPerUsd = payload.rates.UZS;

  for (let i = 0; i < PAIRS.length; i++) {
    const item = PAIRS[i];
    const fromRate = payload.rates[item.code] || 1;
    const crossRate = (1 / fromRate) * uzsPerUsd;

    const row = widget.addStack();
    row.layoutHorizontally();
    row.centerAlignContent();

    const left = row.addText(\`\${item.flag} \${item.code}\`);
    left.font = Font.semiboldSystemFont(14);
    left.textColor = Color.white();

    row.addSpacer();

    const right = row.addText(\`\${formatSpaceNumber(crossRate)} сўм\`);
    right.font = Font.semiboldMonospacedSystemFont(13);
    right.textColor = i === 0 ? new Color("#ff9f0a") : new Color("#f5f5f7");

    if (i < PAIRS.length - 1) {
      widget.addSpacer(6);
    }
  }

  widget.addSpacer(10);
  const updatedDate = new Date(payload.updatedAt);
  const hh = String(updatedDate.getHours()).padStart(2, "0");
  const mm = String(updatedDate.getMinutes()).padStart(2, "0");

  const footer = widget.addText(\`Обновлено в \${hh}:\${mm}\`);
  footer.font = Font.systemFont(10);
  footer.textColor = new Color("#8e8e93");
}

widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  await widget.presentMedium();
}
Script.complete();`;
}
