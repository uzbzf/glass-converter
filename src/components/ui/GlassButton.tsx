import type { ButtonHTMLAttributes, ReactNode } from "react";

export type GlassButtonVariant = "default" | "pill" | "active" | "accent";
export type GlassButtonSize = "sm" | "md" | "icon";

export interface GlassButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
}

const VARIANT_CLASSES: Readonly<Record<GlassButtonVariant, string>> = {
  default: "glass-control hover:-translate-y-[0.5px]",
  pill: "ios-pill hover:-translate-y-[0.5px]",
  active: "ios-pill-active hover:-translate-y-[0.5px]",
  accent: "glass-control-accent hover:-translate-y-[0.5px]",
};

const SIZE_CLASSES: Readonly<Record<GlassButtonSize, string>> = {
  sm: "min-h-11 px-3.5 py-2 text-[13px] font-semibold rounded-full",
  md: "min-h-11 px-4.5 py-2.5 text-sm font-semibold rounded-full",
  icon: "h-11 w-11 rounded-full inline-flex items-center justify-center",
};

export function GlassButton({
  children,
  variant = "default",
  size = "md",
  type = "button",
  className = "",
  ...rest
}: GlassButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 select-none cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)] ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
