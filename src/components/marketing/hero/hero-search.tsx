import { ArrowRight, Search } from "lucide-react";
import { useId } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface HeroSearchProps {
  /** Where the form submits (GET). Works without JavaScript. */
  action: string;
  /** Query parameter name. */
  name?: string;
  placeholder?: string;
  /** Accessible label (visually hidden). */
  label?: string;
  defaultValue?: string;
  buttonLabel?: string;
  className?: string;
}

/**
 * Rounded hero search bar with the blue "Search →" button.
 * A plain GET form: the destination route decides how to search.
 */
export function HeroSearch({
  action,
  name = "q",
  placeholder = "Search for University or Course...",
  label = "Search for a university or course",
  defaultValue,
  buttonLabel = "Search",
  className,
}: HeroSearchProps) {
  const id = useId();
  return (
    <form
      role="search"
      action={action}
      method="get"
      className={cn(
        "flex w-full max-w-xl items-center gap-2 rounded-full bg-surface p-1.5 pl-4 shadow-search ring-1 ring-border sm:gap-3 sm:pl-5",
        "focus-within:ring-2 focus-within:ring-primary",
        className,
      )}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search aria-hidden="true" className="size-5 shrink-0 text-primary" strokeWidth={2.5} />
      <input
        id={id}
        name={name}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="h-11 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted sm:h-12 sm:text-base"
      />
      <Button type="submit" className="h-11 px-5 sm:h-12 sm:px-7">
        {buttonLabel}
        <ArrowRight aria-hidden="true" className="hidden sm:block" />
      </Button>
    </form>
  );
}
