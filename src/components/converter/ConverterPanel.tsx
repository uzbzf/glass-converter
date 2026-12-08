"use client";

import {
  AlertCircle,
  ArrowUpDown,
  Check,
  Copy,
  RefreshCw,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { CurrencySelect } from "@/components/converter/CurrencySelect";
import { QuickRates } from "@/components/converter/QuickRates";
import { ScriptableModal } from "@/components/converter/ScriptableModal";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  getCurrencyMeta,
  QUICK_AMOUNTS,
  QUICK_CURRENCY_CODES,
} from "@/lib/currencies";
import {
  formatAmount,
  formatDateTimeRu,
  formatInputDisplay,
  formatInteger,
  formatTimeRu,
  parseNumericInput,
  sanitizeNumericInput,
} from "@/lib/format";
import { convertCurrency, SEED_FALLBACK_RATES } from "@/lib/rates";
import type { RatesApiResponse } from "@/types/currency";

export interface ConverterPanelProps {
  initialData: RatesApiResponse | null;
}

type ActiveInputSide = "from" | "to";

const LOCAL_CACHE_KEY = "liquid_glass_rates_v1";

function isValidCachedResponse(value: unknown): value is RatesApiResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Partial<RatesApiResponse>;
  return (
    candidate.base === "USD" &&
    typeof candidate.updatedAt === "string" &&
    typeof candidate.rates === "object" &&
    candidate.rates !== null &&
    typeof candidate.rates.UZS === "number"
  );
}

export function ConverterPanel({ initialData }: ConverterPanelProps) {
  const [ratesData, setRatesData] = useState<RatesApiResponse>(() => {
    if (initialData) {
      return initialData;
    }
    return {
      base: "USD",
      rates: { ...SEED_FALLBACK_RATES },
      updatedAt: "",
      providerUpdatedAt: "",
      source: "fallback-seed",
    };
  });

  const [fromCode, setFromCode] = useState<string>("USD");
  const [toCode, setToCode] = useState<string>("UZS");
  const [activeSide, setActiveSide] = useState<ActiveInputSide>("from");
  const [rawInput, setRawInput] = useState<string>("100");
  const [quickTargetSide, setQuickTargetSide] =
    useState<ActiveInputSide>("from");

  const [swapRotated, setSwapRotated] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultCopied, setResultCopied] = useState<boolean>(false);

  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const persistRates = useCallback((payload: RatesApiResponse) => {
    try {
      window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(payload));
    } catch {
      // Игнорируем ограничения хранилища
    }
  }, []);

  const refreshRates = useCallback(
    async (manual: boolean) => {
      setIsRefreshing(true);
      if (manual) {
        setErrorMessage(null);
      }

      try {
        const endpoint = manual ? "/api/rates?refresh=1" : "/api/rates";
        const response = await fetch(endpoint, {
          cache: manual ? "no-store" : "default",
        });

        if (!response.ok) {
          throw new Error("Сервер курсов временно недоступен");
        }

        const json: unknown = await response.json();
        if (!isValidCachedResponse(json)) {
          throw new Error("Получен некорректный ответ с курсами валют");
        }

        setRatesData(json);
        persistRates(json);
        setErrorMessage(null);
      } catch {
        setErrorMessage(
          "Не удалось обновить курсы. Используются сохранённые данные."
        );
      } finally {
        setIsRefreshing(false);
      }
    },
    [persistRates]
  );

  useEffect(() => {
    if (initialData) {
      persistRates(initialData);
      return;
    }

    let cancelled = false;

    const bootstrapFromCacheAndNetwork = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      try {
        const rawCached = window.localStorage.getItem(LOCAL_CACHE_KEY);
        if (rawCached) {
          const parsed: unknown = JSON.parse(rawCached);
          if (!cancelled && isValidCachedResponse(parsed)) {
            setRatesData(parsed);
          }
        }
      } catch {
        // Игнорируем повреждённый локальный кэш
      }

      if (!cancelled) {
        await refreshRates(false);
      }
    };

    void bootstrapFromCacheAndNetwork();

    return () => {
      cancelled = true;
    };
  }, [initialData, persistRates, refreshRates]);

  const availableCodes = useMemo(
    () => Object.keys(ratesData.rates),
    [ratesData.rates]
  );

  const numericValue = useMemo(() => parseNumericInput(rawInput), [rawInput]);

  const fromDisplayValue = useMemo(() => {
    if (activeSide === "from") {
      return formatInputDisplay(rawInput);
    }
    if (rawInput === "") {
      return "";
    }
    const reverseConverted = convertCurrency(
      numericValue,
      toCode,
      fromCode,
      ratesData.rates
    );
    return formatAmount(reverseConverted);
  }, [activeSide, fromCode, numericValue, ratesData.rates, rawInput, toCode]);

  const toDisplayValue = useMemo(() => {
    if (activeSide === "to") {
      return formatInputDisplay(rawInput);
    }
    if (rawInput === "") {
      return "";
    }
    const forwardConverted = convertCurrency(
      numericValue,
      fromCode,
      toCode,
      ratesData.rates
    );
    return formatAmount(forwardConverted);
  }, [activeSide, fromCode, numericValue, ratesData.rates, rawInput, toCode]);

  const currentFromAmount = useMemo(() => {
    if (activeSide === "from") {
      return numericValue;
    }
    return convertCurrency(numericValue, toCode, fromCode, ratesData.rates);
  }, [activeSide, fromCode, numericValue, ratesData.rates, toCode]);

  const unitForwardRate = useMemo(
    () => convertCurrency(1, fromCode, toCode, ratesData.rates),
    [fromCode, ratesData.rates, toCode]
  );

  const unitInverseRate = useMemo(
    () => convertCurrency(1, toCode, fromCode, ratesData.rates),
    [fromCode, ratesData.rates, toCode]
  );

  const fromMeta = getCurrencyMeta(fromCode);
  const toMeta = getCurrencyMeta(toCode);

  const handleFromInputChange = (value: string) => {
    setActiveSide("from");
    setQuickTargetSide("from");
    setRawInput(sanitizeNumericInput(value));
  };

  const handleToInputChange = (value: string) => {
    setActiveSide("to");
    setQuickTargetSide("to");
    setRawInput(sanitizeNumericInput(value));
  };

  const handleSwap = () => {
    setSwapRotated((prev) => !prev);
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const handleSelectFromCurrency = (nextCode: string) => {
    if (nextCode === toCode) {
      handleSwap();
      return;
    }
    setFromCode(nextCode);
  };

  const handleSelectToCurrency = (nextCode: string) => {
    if (nextCode === fromCode) {
      handleSwap();
      return;
    }
    setToCode(nextCode);
  };

  const handleQuickCurrencyPick = (code: string) => {
    if (quickTargetSide === "from") {
      handleSelectFromCurrency(code);
    } else {
      handleSelectToCurrency(code);
    }
  };

  const handleQuickAmount = (amount: number) => {
    setActiveSide("from");
    setQuickTargetSide("from");
    setRawInput(String(amount));
  };

  const handleSelectPopularPair = (nextFrom: string, nextTo: string) => {
    setFromCode(nextFrom);
    setToCode(nextTo);
    setActiveSide("from");
    setQuickTargetSide("from");
    if (!rawInput || numericValue === 0) {
      setRawInput("100");
    }
  };

  const handleCopyResult = async () => {
    const textToCopy = toDisplayValue || "0";
    try {
      await navigator.clipboard.writeText(textToCopy);
      setResultCopied(true);
      window.setTimeout(() => setResultCopied(false), 1800);
    } catch {
      // Игнорируем отсутствие доступа к буферу обмена
    }
  };

  const formattedTime = hydrated ? formatTimeRu(ratesData.updatedAt) : "—:—";
  const hasTimestamp = Boolean(ratesData.updatedAt);
  const fullTimestampTooltip = hydrated
    ? hasTimestamp
      ? `Обновление источника: ${formatDateTimeRu(ratesData.updatedAt)}`
      : "Локальный резервный курс"
    : "Загрузка времени обновления";

  const activeCurrencyForStrip =
    quickTargetSide === "from" ? fromCode : toCode;

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-5">
      {/* Лаконичный нативный заголовок iOS */}
      <header className="flex items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight leading-tight text-glass-primary">
            Валюты
          </h1>
          <p
            className="text-[13px] text-glass-muted tabular-nums truncate mt-0.5"
            title={fullTimestampTooltip}
          >
            {hydrated && !hasTimestamp
              ? "Резервный курс"
              : `Обновлено в ${formattedTime}`}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <GlassButton
            size="icon"
            onClick={() => void refreshRates(true)}
            disabled={isRefreshing}
            aria-label="Обновить курсы валют вручную"
            title="Обновить курсы валют"
          >
            <RefreshCw
              className={`h-[18px] w-[18px] text-glass-secondary transition-transform ${
                isRefreshing ? "animate-spin text-glass-accent" : ""
              }`}
              aria-hidden="true"
            />
          </GlassButton>
          <ThemeToggle />
        </div>
      </header>

      {/* Деликатное уведомление при сбое сети */}
      {errorMessage ? (
        <div
          role="status"
          className="glass-panel rounded-[20px] pl-4 pr-2 py-2 flex items-center justify-between gap-2 text-[13px] badge-status-warn"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="leading-snug">{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            aria-label="Скрыть уведомление"
            className="h-11 w-11 rounded-full inline-flex items-center justify-center shrink-0 opacity-75 hover:opacity-100 active:scale-95 transition-all cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {/* Единый сгруппированный блок карточек «Отдаёте» и «Получаете» */}
      <section aria-label="Конвертер валют" className="flex flex-col gap-3">
        <div className="relative flex flex-col gap-1.5">
          {/* Карточка «Отдаёте» */}
          <GlassCard as="div" className="px-4 pt-4 pb-5 sm:px-5 sm:pt-4.5 sm:pb-5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="converter-from-input"
                className="text-[13px] font-medium text-glass-muted truncate"
              >
                Отдаёте · {fromMeta.name}
              </label>
              {rawInput ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveSide("from");
                    setQuickTargetSide("from");
                    setRawInput("");
                  }}
                  aria-label="Очистить введённую сумму"
                  title="Сбросить сумму"
                  className="min-h-11 -my-2.5 -mr-2 px-2.5 rounded-full text-xs font-medium text-glass-muted hover:text-glass-primary active:scale-95 inline-flex items-center gap-1 cursor-pointer transition-all shrink-0"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Сбросить</span>
                </button>
              ) : null}
            </div>

            <div className="mt-2 flex items-center justify-between gap-3">
              <input
                id="converter-from-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0"
                value={fromDisplayValue}
                onFocus={() => {
                  setActiveSide("from");
                  setQuickTargetSide("from");
                }}
                onChange={(event) => handleFromInputChange(event.target.value)}
                aria-label={`Сумма в валюте ${fromMeta.name} (${fromMeta.code})`}
                className="w-full min-w-0 bg-transparent text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight text-glass-primary placeholder:text-glass-muted/40 focus:outline-none"
              />

              <CurrencySelect
                selectedCode={fromCode}
                availableCodes={availableCodes}
                dialogTitle="Исходная валюта"
                onSelect={handleSelectFromCurrency}
              />
            </div>
          </GlassCard>

          {/* Оранжевая стеклянная линза Swap (в стиле кнопки '=' калькулятора iPhone) */}
          <div className="relative h-0 flex items-center justify-center z-10">
            <button
              type="button"
              onClick={handleSwap}
              aria-label={`Поменять валюты местами: ${fromCode} и ${toCode}`}
              title="Поменять валюты местами"
              className="glass-swap-lens h-11 w-11 rounded-full inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)]"
            >
              <ArrowUpDown
                className={`h-[18px] w-[18px] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  swapRotated ? "rotate-180" : "rotate-0"
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Карточка «Получаете» */}
          <GlassCard as="div" className="px-4 pt-5 pb-4 sm:px-5 sm:pt-5 sm:pb-4.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="converter-to-input"
                className="text-[13px] font-medium text-glass-muted truncate"
              >
                Получаете · {toMeta.name}
              </label>
              <button
                type="button"
                onClick={() => void handleCopyResult()}
                aria-label="Скопировать сконвертированную сумму"
                title="Скопировать результат"
                className="min-h-11 -my-2.5 -mr-2 px-2.5 rounded-full text-xs font-medium text-glass-muted hover:text-glass-primary active:scale-95 inline-flex items-center gap-1 cursor-pointer transition-all shrink-0"
              >
                {resultCopied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-glass-accent"
                      aria-hidden="true"
                    />
                    <span className="text-glass-accent">Скопировано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Копировать</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3">
              <input
                id="converter-to-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0"
                value={toDisplayValue}
                onFocus={() => {
                  setActiveSide("to");
                  setQuickTargetSide("to");
                }}
                onChange={(event) => handleToInputChange(event.target.value)}
                aria-label={`Сумма в валюте ${toMeta.name} (${toMeta.code})`}
                className="w-full min-w-0 bg-transparent text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight text-glass-primary placeholder:text-glass-muted/40 focus:outline-none"
              />

              <CurrencySelect
                selectedCode={toCode}
                availableCodes={availableCodes}
                dialogTitle="Целевая валюта"
                onSelect={handleSelectToCurrency}
              />
            </div>

            {/* Спокойная справочная строка курса внутри блока */}
            <div className="mt-3.5 pt-3 ios-hairline-top flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-glass-muted tabular-nums">
              <span>
                1 {fromCode} ={" "}
                <span className="font-medium text-glass-secondary">
                  {formatAmount(unitForwardRate)} {toCode}
                </span>
              </span>
              <span>
                1 {toCode} = {formatAmount(unitInverseRate)} {fromCode}
              </span>
            </div>
          </GlassCard>
        </div>

        {/* Стеклянные капсулы быстрого выбора валюты без обрезки по краям */}
        <div
          role="group"
          aria-label={`Быстрый выбор валюты (${
            quickTargetSide === "from" ? "Отдаёте" : "Получаете"
          })`}
          className="grid grid-cols-4 gap-2"
        >
          {QUICK_CURRENCY_CODES.map((code) => {
            const meta = getCurrencyMeta(code);
            const isCurrent = activeCurrencyForStrip === code;

            return (
              <GlassButton
                key={code}
                variant={isCurrent ? "active" : "pill"}
                size="sm"
                onClick={() => handleQuickCurrencyPick(code)}
                title={`${meta.name} (${meta.code})`}
                className="px-2.5 gap-1.5 tracking-tight"
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {meta.flag}
                </span>
                <span>{meta.code}</span>
              </GlassButton>
            );
          })}
        </div>

        {/* Выпуклые стеклянные линзы быстрых сумм */}
        <div
          role="group"
          aria-label={`Быстрые суммы в ${fromCode}`}
          className="grid grid-cols-5 gap-1.5"
        >
          {QUICK_AMOUNTS.map((preset) => {
            const isSelected =
              activeSide === "from" &&
              Math.abs(currentFromAmount - preset) < 0.0001 &&
              rawInput !== "";

            return (
              <GlassButton
                key={preset}
                variant={isSelected ? "active" : "pill"}
                size="sm"
                onClick={() => handleQuickAmount(preset)}
                aria-label={`Подставить сумму ${formatInteger(preset)} ${fromCode}`}
                className="px-1.5 tabular-nums"
              >
                {formatInteger(preset)}
              </GlassButton>
            );
          })}
        </div>
      </section>

      {/* Нативный iOS Grouped Inset List популярных курсов к UZS */}
      <QuickRates
        rates={ratesData.rates}
        activeFromCode={fromCode}
        activeToCode={toCode}
        onSelectPair={handleSelectPopularPair}
      />

      {/* Лаконичный подвал с виджетом Scriptable */}
      <footer className="flex flex-col items-center gap-2.5 pt-1">
        <ScriptableModal />
        <p className="text-xs text-glass-muted text-center">
          Кэш 5 мин · Работает на экране «Домой»
        </p>
      </footer>
    </div>
  );
}
