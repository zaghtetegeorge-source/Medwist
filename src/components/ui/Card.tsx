import clsx from "clsx";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-900/5",
        className,
      )}
    >
      {children}
    </div>
  );
}
