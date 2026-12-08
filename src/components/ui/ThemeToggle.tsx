"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { GlassButton } from "@/components/ui/GlassButton";

type ResolvedScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";
const THEME_CHANGE_EVENT = "glass-theme-change";

function readStoredScheme(): ResolvedScheme | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === "light" || raw === "dark" ? raw : null;
  } catch {
    return null;
  }
}

function applySchemeToDom(scheme: ResolvedScheme): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = scheme;

  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", scheme);
  }
}

function subscribeToScheme(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      applySchemeToDom(readStoredScheme() ?? "dark");
      onStoreChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getClientSchemeSnapshot(): ResolvedScheme {
  return readStoredScheme() ?? "dark";
}

function getServerSchemeSnapshot(): ResolvedScheme {
  return "dark";
}

export function ThemeToggle() {
  const resolvedScheme = useSyncExternalStore(
    subscribeToScheme,
    getClientSchemeSnapshot,
    getServerSchemeSnapshot
  );

  const handleToggle = () => {
    const currentScheme = getClientSchemeSnapshot();
    const nextScheme: ResolvedScheme =
      currentScheme === "dark" ? "light" : "dark";

    try {
      window.localStorage.setItem(STORAGE_KEY, nextScheme);
    } catch {
      // Игнорируем ошибку доступа к localStorage в приватном режиме
    }

    applySchemeToDom(nextScheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const isDark = resolvedScheme === "dark";
  const label = isDark
    ? "Переключить на светлую тему"
    : "Переключить на тёмную тему";

  return (
    <GlassButton
      size="icon"
      onClick={handleToggle}
      aria-label={label}
      title={label}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-glass-secondary" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-glass-secondary" aria-hidden="true" />
      )}
    </GlassButton>
  );
}
