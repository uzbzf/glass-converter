import type { HTMLAttributes, ReactNode } from "react";

export interface GlassCardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: "section" | "div" | "article";
  elevated?: boolean;
}

export function GlassCard({
  children,
  as: Component = "section",
  elevated = false,
  className = "",
  ...rest
}: GlassCardProps) {
  const surfaceClass = elevated ? "glass-floating" : "glass-panel";

  return (
    <Component
      className={`${surfaceClass} relative rounded-[24px] transition-colors duration-200 ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
