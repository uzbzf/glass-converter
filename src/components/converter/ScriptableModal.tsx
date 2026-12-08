"use client";

import { Check, Copy, Smartphone, X } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { GlassButton } from "@/components/ui/GlassButton";
import { buildScriptableWidgetCode } from "@/lib/scriptable-widget";

function subscribeNoop(): () => void {
  return () => {};
}

function getClientOrigin(): string {
  return window.location.origin || "https://glass-converter.app";
}

function getServerOrigin(): string {
  return "https://glass-converter.app";
}

export function ScriptableModal() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  const origin = useSyncExternalStore(
    subscribeNoop,
    getClientOrigin,
    getServerOrigin
  );
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    dialog.setAttribute("closedby", "any");

    const handleClose = () => {
      dialog.returnValue = "";
      setCopied(false);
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

  const widgetCode = useMemo(
    () => buildScriptableWidgetCode(origin),
    [origin]
  );

  const openModal = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }
    setCopied(false);
    dialog.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(widgetCode);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = widgetCode;
      textarea.setAttribute("readonly", "true");
      textarea.className = "sr-only";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    }
  };

  return (
    <>
      <GlassButton
        variant="pill"
        size="sm"
        onClick={openModal}
        className="text-glass-secondary"
        title="Открыть готовый код виджета курсов для приложения Scriptable на iOS"
      >
        <Smartphone className="h-4 w-4 text-glass-muted" aria-hidden="true" />
        <span>Виджет для iOS (Scriptable)</span>
      </GlassButton>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="glass-dialog w-full rounded-[24px]"
      >
        <div className="glass-floating rounded-[24px] p-5 flex flex-col max-h-[84dvh]">
          <div className="flex items-center justify-between gap-3 pb-3.5 ios-hairline-bottom">
            <div className="min-w-0">
              <h1
                id={titleId}
                className="text-[17px] font-semibold tracking-tight text-glass-primary"
              >
                Виджет для iOS (Scriptable)
              </h1>
              <p className="text-xs text-glass-muted mt-0.5">
                Курсы USD, EUR и RUB к UZS на экране «Домой»
              </p>
            </div>

            <button
              type="button"
              onClick={closeModal}
              aria-label="Закрыть модальное окно виджета"
              className="ios-pill h-11 w-11 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="h-[18px] w-[18px] text-glass-secondary" aria-hidden="true" />
            </button>
          </div>

          <ol className="mt-3.5 space-y-1.5 text-xs text-glass-secondary">
            <li>
              <strong className="font-semibold text-glass-primary">1.</strong>{" "}
              Установите бесплатное приложение Scriptable из App Store.
            </li>
            <li>
              <strong className="font-semibold text-glass-primary">2.</strong>{" "}
              Нажмите «+» и вставьте скопированный ниже скрипт.
            </li>
            <li>
              <strong className="font-semibold text-glass-primary">3.</strong>{" "}
              Добавьте виджет Scriptable на экран «Домой» и выберите скрипт.
            </li>
          </ol>

          <div className="mt-3.5 flex-1 min-h-44 overflow-hidden rounded-2xl glass-code-block flex flex-col">
            <div className="flex items-center justify-between px-3.5 py-2 ios-hairline-bottom text-[11px] text-glass-muted">
              <span className="font-mono">rates-widget.js</span>
              <span>/api/rates</span>
            </div>
            <pre className="p-3.5 text-xs font-mono leading-relaxed text-glass-primary overflow-auto flex-1 select-all">
              <code>{widgetCode}</code>
            </pre>
          </div>

          <div className="mt-4 pt-3.5 ios-hairline-top flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2">
            <GlassButton variant="pill" onClick={closeModal}>
              Закрыть
            </GlassButton>
            <GlassButton
              variant="accent"
              onClick={() => void handleCopyCode()}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Скопировано</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Скопировать код</span>
                </>
              )}
            </GlassButton>
          </div>
        </div>
      </dialog>
    </>
  );
}
