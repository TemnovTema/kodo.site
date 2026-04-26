import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const primary =
  "ui-radius-pill inline-flex h-10 items-center justify-center border border-kodo-blue/28 bg-kodo-blue px-5 text-[14px] font-semibold leading-none text-kodo-bg shadow-[0_0_14px_rgba(96,135,194,0.1)] transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-kodo-blue/36 hover:bg-kodo-blue/93 hover:shadow-[0_0_18px_rgba(96,135,194,0.14)] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kodo-blue/35 xl:h-11 xl:px-6 xl:text-[0.95rem]";
const secondary =
  "ui-radius-pill inline-flex h-10 items-center justify-center ui-surface-control px-5 text-[14px] font-medium leading-none text-kodo-fg transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-white/[0.09] hover:bg-white/[0.045] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kodo-blue/25 xl:h-11 xl:px-6 xl:text-[0.95rem]";
const ghost =
  "ui-radius-pill inline-flex h-10 items-center px-3 text-[14px] font-medium leading-none text-kodo-muted transition-[background-color,color,transform] duration-150 ease-out hover:bg-white/[0.028] hover:text-kodo-fg active:translate-y-px";

export function ProductButtonPrimary({
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & { children: ReactNode }) {
  return (
    <button type="button" className={`${primary} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ProductButtonSecondary({
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & { children: ReactNode }) {
  return (
    <button type="button" className={`${secondary} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ProductButtonGhost({
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & { children: ReactNode }) {
  return (
    <button type="button" className={`${ghost} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ProductLinkPrimary({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={`${primary} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function ProductLinkSecondary({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={`${secondary} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function ProductLinkGhost({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={`${ghost} ${className}`} {...props}>
      {children}
    </Link>
  );
}
