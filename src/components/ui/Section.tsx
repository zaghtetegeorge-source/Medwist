import clsx from "clsx";
import type { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  children,
  className,
  containerClassName,
  id,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={clsx("py-16 sm:py-20 lg:py-24", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  light?: boolean;
}) {
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-start",
      )}
    >
      {eyebrow && (
        <span
          className={clsx(
            "mb-3 inline-block text-sm font-semibold uppercase tracking-wide",
            light ? "text-brand-200" : "text-brand-600",
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          "font-serif text-3xl font-bold tracking-tight sm:text-4xl",
          light ? "text-white" : "text-brand-950",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            "mt-4 text-lg",
            light ? "text-brand-100" : "text-slate-600",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
