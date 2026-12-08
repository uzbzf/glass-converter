"use client";

import { Check, ChevronDown, Search, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  getCurrencyMeta,
  QUICK_CURRENCY_CODES,
  sortCurrencyCodes,
} from "@/lib/currencies";

export interface CurrencySelectProps {
  selectedCode: string;
  availableCodes: readonly string[];
  dialogTitle: string;
  onSelect: (code: string) => void;
}

export function CurrencySelect({
  selectedCode,
  availableCodes,
  dialogTitle,
  onSelect,
}: CurrencySelectProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const titleId = useId();

  const [query, setQuery] = useState<string>("");

  const selectedMeta = getCurrencyMeta(selectedCode);

  const sortedCodes = useMemo(
    () => sortCurrencyCodes(availableCodes),
    [availableCodes]
  );

  const filteredCodes = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return sortedCodes;
    }

    return sortedCodes.filter((code) => {
      const meta = getCurrencyMeta(code);
      return (
        meta.code.toLowerCase().includes(trimmed) ||
        meta.name.toLowerCase().includes(trimmed) ||
        meta.symbol.toLowerCase().includes(trimmed)
      );
    });
  }, [query, sortedCodes]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    dialog.setAttribute("closedby", "any");

    const handleClose = () => {
      dialog.returnValue = "";
      setQuery("");
    };

    let pressedOutside = false;

    const isPointerOutside = (event: PointerEvent): boolean => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) {
        return;
      }
      pressedOutside = isPointerOutside(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) {
        return;
      }
      if (pressedOutside && isPointerOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }
    setQuery("");
    dialog.showModal();
    window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleChoose = (code: string) => {
    onSelect(code);
    closeDialog();
  };

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label={`${dialogTitle}: сейчас выбрана валюта ${selectedMeta.code} (${selectedMeta.name})`}
        title={`${selectedMeta.name} (${selectedMeta.code})`}
        className="ios-pill min-h-11 shrink-0 inline-flex items-center gap-2 rounded-full pl-3.5 pr-3 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)]"
      >
        <span className="text-xl leading-none" aria-hidden="true">
          {selectedMeta.flag}
        </span>
        <span className="text-[16px] font-semibold tracking-tight text-glass-primary">
          {selectedMeta.code}
        </span>
        <ChevronDown
          className="h-4 w-4 text-glass-muted"
          aria-hidden="true"
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="glass-dialog w-full rounded-[24px]"
      >
        <div className="glass-floating rounded-[24px] p-4 sm:p-5 flex flex-col max-h-[82dvh]">
          <div className="flex items-center justify-between gap-3 pb-3 ios-hairline-bottom">
            <div>
              <h1
                id={titleId}
                className="text-[17px] font-semibold tracking-tight text-glass-primary"
              >
                {dialogTitle}
              </h1>
              <p className="text-xs text-glass-muted tabular-nums">
                Валют в списке: {sortedCodes.length}
              </p>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Закрыть окно выбора валюты"
              className="ios-pill h-11 w-11 rounded-full inline-flex items-center justify-center cursor-pointer shrink-0"
            >
              <X className="h-[18px] w-[18px] text-glass-secondary" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 ios-pill rounded-full min-h-11 pl-3.5 pr-2 flex items-center gap-2.5">
            <Search
              className="h-4 w-4 shrink-0 text-glass-muted"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Код или название (USD, сум, евро)"
              aria-label="Поиск валюты по коду или названию"
              className="w-full bg-transparent text-base sm:text-sm text-glass-primary placeholder:text-glass-muted focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Очистить поиск"
                className="h-11 w-11 -mr-2 rounded-full inline-flex items-center justify-center text-glass-muted hover:text-glass-primary cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {!query.trim() ? (
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {QUICK_CURRENCY_CODES.map((quickCode) => {
                const meta = getCurrencyMeta(quickCode);
                const isActive = quickCode === selectedCode;
                return (
                  <button
                    key={quickCode}
                    type="button"
                    onClick={() => handleChoose(quickCode)}
                    className={`${
                      isActive ? "ios-pill-active" : "ios-pill"
                    } min-h-11 rounded-full px-2 text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer`}
                  >
                    <span aria-hidden="true">{meta.flag}</span>
                    <span>{meta.code}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="mt-3 overflow-y-auto flex-1 min-h-48 -mx-1 px-1">
            {filteredCodes.length === 0 ? (
              <div className="py-10 text-center text-sm text-glass-muted">
                Валюта «{query}» не найдена
              </div>
            ) : (
              filteredCodes.map((code, index) => {
                const meta = getCurrencyMeta(code);
                const isSelected = code === selectedCode;
                const hasDivider = index < filteredCodes.length - 1;
                const showSubtitle = meta.name !== meta.code;

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleChoose(code)}
                    className="ios-list-row w-full min-h-[52px] pl-3 rounded-2xl text-left flex items-center gap-3 cursor-pointer"
                  >
                    <span
                      className="text-xl leading-none shrink-0 w-7 text-center"
                      aria-hidden="true"
                    >
                      {meta.flag}
                    </span>

                    <div
                      className={`flex-1 min-w-0 pr-3 py-2.5 flex items-center justify-between gap-3 ${
                        hasDivider ? "ios-hairline-bottom" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[15px] font-semibold ${
                              isSelected
                                ? "text-glass-accent"
                                : "text-glass-primary"
                            }`}
                          >
                            {meta.code}
                          </span>
                          {meta.symbol !== meta.code ? (
                            <span className="text-xs text-glass-muted">
                              {meta.symbol}
                            </span>
                          ) : null}
                        </div>
                        {showSubtitle ? (
                          <p className="text-xs text-glass-muted truncate mt-0.5">
                            {meta.name}
                          </p>
                        ) : null}
                      </div>

                      {isSelected ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-glass-accent"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
