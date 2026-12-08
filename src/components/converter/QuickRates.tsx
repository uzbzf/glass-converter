"use client";

import { ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { getCurrencyMeta, POPULAR_UZS_BASE_CODES } from "@/lib/currencies";
import { formatAmount } from "@/lib/format";
import { convertCurrency } from "@/lib/rates";

export interface QuickRatesProps {
  rates: Readonly<Record<string, number>>;
  activeFromCode: string;
  activeToCode: string;
  onSelectPair: (fromCode: string, toCode: string) => void;
}

export function QuickRates({
  rates,
  activeFromCode,
  activeToCode,
  onSelectPair,
}: QuickRatesProps) {
  return (
    <section aria-label="Популярные курсы к UZS">
      <div className="flex items-center justify-between px-4 mb-2">
        <h2 className="text-[13px] font-medium text-glass-muted">
          Популярные курсы к UZS
        </h2>
      </div>

      <GlassCard as="div" className="overflow-hidden p-0">
        {POPULAR_UZS_BASE_CODES.map((code, index) => {
          const meta = getCurrencyMeta(code);
          const rateToUzs = convertCurrency(1, code, "UZS", rates);
          const isCurrentPair =
            activeFromCode === code && activeToCode === "UZS";
          const hasDivider = index < POPULAR_UZS_BASE_CODES.length - 1;

          return (
            <button
              key={code}
              type="button"
              onClick={() => onSelectPair(code, "UZS")}
              title={`Выбрать пару ${code} → UZS`}
              className="ios-list-row w-full min-h-[58px] pl-4 text-left flex items-center gap-3.5 cursor-pointer focus-visible:outline-none focus-visible:bg-[var(--ios-row-hover)]"
            >
              <span
                className="text-2xl leading-none shrink-0 w-7 text-center"
                aria-hidden="true"
              >
                {meta.flag}
              </span>

              <div
                className={`flex-1 min-w-0 pr-4 py-3 flex items-center justify-between gap-3 ${
                  hasDivider ? "ios-hairline-bottom" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold tracking-tight text-glass-primary tabular-nums leading-snug">
                    1 {meta.code}
                  </p>
                  <p className="text-xs text-glass-muted truncate leading-tight mt-0.5">
                    {meta.name}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-[16px] font-semibold tabular-nums tracking-tight ${
                      isCurrentPair
                        ? "text-glass-accent"
                        : "text-glass-primary"
                    }`}
                  >
                    {formatAmount(rateToUzs)}
                    <span className="ml-1 text-xs font-normal text-glass-muted">
                      сўм
                    </span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-glass-muted opacity-55"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          );
        })}
      </GlassCard>
    </section>
  );
}
