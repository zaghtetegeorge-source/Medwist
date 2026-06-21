"use client";

import Link from "next/link";
import clsx from "clsx";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "white"
  | "outlineWhite"
  | "ghostWhite";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 shadow-sm shadow-brand-600/20",
  secondary: "bg-brand-950 text-white hover:bg-brand-900",
  outline: "border-2 border-brand-200 text-brand-700 hover:bg-brand-50",
  ghost: "text-brand-700 hover:bg-brand-50",
  white: "bg-white text-brand-700 hover:bg-brand-50",
  outlineWhite: "border-2 border-white/40 text-white hover:bg-white/10",
  ghostWhite: "text-white hover:bg-white/10",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps
  extends BaseProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> {
  href: string;
}

interface PlainButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: never;
}

export function Button(props: LinkButtonProps | PlainButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (props.href) {
    const { href, ...rest } = props;
    const anchorProps = rest as Omit<
      LinkButtonProps,
      "variant" | "size" | "className" | "children" | "href"
    >;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { href: _href, ...rest } = props;
  void _href;
  const buttonProps = rest as Omit<
    PlainButtonProps,
    "variant" | "size" | "className" | "children" | "href"
  >;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
