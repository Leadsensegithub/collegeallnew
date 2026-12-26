import type { ComponentProps, ElementType } from "react";

import { cn } from "@/utils/cn";

type ContainerProps<T extends ElementType> = { as?: T } & Omit<ComponentProps<T>, "as">;

/** Centred 1280px content column with the responsive site gutter. */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Comp: ElementType = as ?? "div";
  return <Comp className={cn("container-site", className)} {...props} />;
}
