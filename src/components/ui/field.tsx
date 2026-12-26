"use client";

import { Slot } from "radix-ui";
import { useId, type ReactNode } from "react";

import { cn } from "@/utils/cn";

import { Label } from "./label";

/** Accessibility props Field gives to its control. */
export interface FieldControlProps {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
  "aria-required": true | undefined;
}

interface FieldProps {
  label: ReactNode;
  /**
   * The control. Either a single element (it receives the props through
   * Slot), or a render function for compound controls such as Select,
   * where the props must reach an inner element (the trigger).
   */
  children: ReactNode | ((control: FieldControlProps) => ReactNode);
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  /** Override the generated id (useful when a form library supplies one). */
  id?: string;
}

/**
 * Label + control + hint + error, wired for accessibility:
 * - the label targets the control
 * - hint and error are linked through aria-describedby
 * - an error sets aria-invalid and is announced (role="alert")
 *
 *   <Field label="Email" error={errors.email}><Input type="email" /></Field>
 *
 *   <Field label="Course level">
 *     {(control) => (
 *       <Select><SelectTrigger {...control}><SelectValue /></SelectTrigger>...</Select>
 *     )}
 *   </Field>
 */
export function Field({ label, children, hint, error, required, className, id }: FieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const control: FieldControlProps = {
    id: controlId,
    "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-required": required ? true : undefined,
  };

  return (
    <div data-slot="field" className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={controlId}>
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-danger">
            *
          </span>
        ) : null}
      </Label>
      {typeof children === "function" ? (
        children(control)
      ) : (
        <Slot.Root {...control}>{children}</Slot.Root>
      )}
      {hint ? (
        <p id={hintId} className="text-sm text-ink-subtle">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
