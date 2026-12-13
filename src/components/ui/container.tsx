import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/cn";

const widths = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

type ContainerProps<T extends ElementType> = {
  as?: T;
  size?: keyof typeof widths;
} & ComponentPropsWithoutRef<T>;

/** Zentrierter Inhaltsbereich mit einheitlichen Seitenabständen. */
export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return <Component className={cn("mx-auto w-full px-6 sm:px-8", widths[size], className)} {...props} />;
}
