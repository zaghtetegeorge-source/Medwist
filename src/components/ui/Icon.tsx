import * as icons from "lucide-react";
import type { LucideProps } from "lucide-react";

export type IconName = keyof typeof icons;

export function Icon({
  name,
  className,
  ...props
}: { name: string } & Omit<LucideProps, "ref">) {
  const LucideIcon = (icons as unknown as Record<string, icons.LucideIcon>)[
    name
  ];
  if (!LucideIcon) return null;
  return <LucideIcon className={className} {...props} />;
}
