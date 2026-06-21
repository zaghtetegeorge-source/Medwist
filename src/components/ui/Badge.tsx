import clsx from "clsx";
import type { ReactNode } from "react";

export function Badge({
  children,
  className,
  variant = "brand",
}: {
  children: ReactNode;
  className?: string;
  variant?: "brand" | "white" | "outline";
}) {
  const variantClasses: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    white: "bg-white/15 text-white backdrop-blur",
    outline: "border border-brand-200 text-brand-700",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
