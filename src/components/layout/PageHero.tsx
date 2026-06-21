import clsx from "clsx";
import type { ReactNode } from "react";
import { Container } from "../ui/Container";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  cambridge = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cambridge?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={clsx(
        "py-16 sm:py-20",
        cambridge
          ? "bg-gradient-to-br from-cambridge-900 to-cambridge-700"
          : "bg-gradient-to-br from-brand-950 to-brand-700",
      )}
    >
      <Container className="text-center">
        {eyebrow && (
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wide text-white/70">
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{subtitle}</p>
        )}
        {children}
      </Container>
    </section>
  );
}
