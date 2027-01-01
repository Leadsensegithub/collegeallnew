"use client";

import { Slot } from "radix-ui";
import { Check, CheckCircle2, ShieldCheck, X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { useId, type ReactNode } from "react";

import type { FieldControlProps } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { cn } from "@/utils/cn";

import "./split-navy-modal.css";

interface SplitNavyModalProps {
  open: boolean;
  onOpenChange: (nextOpen: boolean) => void;
  trigger?: ReactNode;
  onReturnFocus?: (() => void) | undefined;
  /** Desktop left navy panel copy & art */
  chipIcon: ReactNode;
  chipLabel: string;
  headline: ReactNode;
  subcopy: string;
  tickItems: readonly string[];
  desktopIllustration: ReactNode;
  /** Mobile top slim navy banner copy & art */
  mobileBadgeIcon: ReactNode;
  mobileChipIcon: ReactNode;
  mobileSubcopy: string;
  hideMobileBanner?: boolean;
  isSuccess?: boolean;
  singleStep?: boolean;
  rightPanelClassName?: string | undefined;
  children: ReactNode;
}

/**
 * Shared accessible modal shell (Radix Dialog):
 * - Desktop (`lg+`): 900px centered split card (340px navy panel + white form panel).
 * - Mobile (`< lg`): bottom sheet with 18px handle strip + slim navy banner.
 * - Success mode: standalone single-column centered white card (no left panel or banner).
 */
export function SplitNavyModal({
  open,
  onOpenChange,
  trigger,
  onReturnFocus,
  chipIcon,
  chipLabel,
  headline,
  subcopy,
  tickItems,
  desktopIllustration,
  mobileBadgeIcon,
  mobileChipIcon,
  mobileSubcopy,
  hideMobileBanner = false,
  isSuccess = false,
  singleStep = false,
  rightPanelClassName,
  children,
}: SplitNavyModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {trigger}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn("cb-sch-modal-overlay", isSuccess && "is-success-mode")}
        >
          <DialogPrimitive.Content
            aria-describedby={undefined}
            onCloseAutoFocus={
              onReturnFocus
                ? (event) => {
                    event.preventDefault();
                    onReturnFocus();
                  }
                : undefined
            }
            className={cn("cb-sch-modal-content", isSuccess && "is-success-mode")}
          >
            {/* Desktop Left Navy Panel (omitted entirely in success mode) */}
            {!isSuccess ? (
              <aside aria-hidden="true" className="cb-sch-left-panel">
                <span className="cb-sch-deco-circle cb-sch-deco-circle-tr" />
                <span className="cb-sch-deco-circle cb-sch-deco-circle-bl" />

                <div className="cb-sch-left-inner">
                  <div className="cb-sch-left-chip">
                    {chipIcon}
                    <span>{chipLabel}</span>
                  </div>

                  <p className="cb-sch-left-title">{headline}</p>

                  <p className="cb-sch-left-sub">{subcopy}</p>

                  <div className="cb-sch-left-ticks">
                    {tickItems.map((item) => (
                      <span key={item} className="cb-sch-tick-chip">
                        <Check
                          aria-hidden="true"
                          size={12}
                          strokeWidth={2.6}
                          className="text-[#ffc22a]"
                        />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="cb-sch-left-art">{desktopIllustration}</div>
                </div>
              </aside>
            ) : null}

            {/* Mobile Top Handle Strip (omitted in success mode) */}
            {!isSuccess ? (
              <div aria-hidden="true" className="cb-sch-mob-handle">
                <span className="cb-sch-mob-handle-pill" />
              </div>
            ) : null}

            {/* Mobile Slim Navy Banner (below lg, omitted in success mode) */}
            {!isSuccess && !hideMobileBanner ? (
              <div className="cb-sch-mob-banner">
                {mobileBadgeIcon}

                <div className="cb-sch-mob-banner-copy">
                  <div className="cb-sch-mob-chip">
                    {mobileChipIcon}
                    <span>{chipLabel}</span>
                  </div>
                  <p className="cb-sch-mob-title">{headline}</p>
                  <p className="cb-sch-mob-sub">{mobileSubcopy}</p>
                </div>

                <DialogPrimitive.Close aria-label="Close modal" className="cb-sch-mob-close">
                  <X aria-hidden="true" size={14} strokeWidth={2.25} />
                </DialogPrimitive.Close>
              </div>
            ) : null}

            {/* White Form / Confirmation Panel */}
            <div
              className={cn(
                "cb-sch-right-panel",
                singleStep && "is-single-step",
                isSuccess && "is-success-mode",
                rightPanelClassName,
              )}
            >
              {children}
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

interface SplitNavyModalHeaderProps {
  title: string;
  subtitle?: string | undefined;
}

export function SplitNavyModalHeader({ title, subtitle }: SplitNavyModalHeaderProps) {
  return (
    <div className={cn("cb-sch-modal-header", subtitle && "has-subtitle")}>
      {subtitle ? (
        <div className="cb-sch-modal-heading-wrap">
          <DialogPrimitive.Title className="cb-sch-modal-title">{title}</DialogPrimitive.Title>
          <p className="cb-sch-modal-subtitle">{subtitle}</p>
        </div>
      ) : (
        <DialogPrimitive.Title className="cb-sch-modal-title">{title}</DialogPrimitive.Title>
      )}

      <DialogPrimitive.Close aria-label="Close modal" className="cb-sch-close-btn">
        <X aria-hidden="true" size={14} strokeWidth={2.25} />
      </DialogPrimitive.Close>
    </div>
  );
}

interface SplitNavyModalFooterProps {
  actions: ReactNode;
  noteFull: string;
  noteShort?: string | undefined;
}

export function SplitNavyModalFooter({ actions, noteFull, noteShort }: SplitNavyModalFooterProps) {
  return (
    <div className="cb-sch-modal-footer">
      <div className="cb-sch-footer-actions">{actions}</div>

      <p className="cb-sch-shield-note">
        <ShieldCheck aria-hidden="true" size={13} strokeWidth={2} />
        {noteShort ? (
          <>
            <span className="cb-sch-note-full">{noteFull}</span>
            <span className="cb-sch-note-short" aria-hidden="true">
              {noteShort}
            </span>
          </>
        ) : (
          <span>{noteFull}</span>
        )}
      </p>
    </div>
  );
}

interface SplitNavyModalSuccessProps {
  srTitle: string;
  heading: string;
  description: string;
  chip?: ReactNode;
  action: ReactNode;
}

export function SplitNavyModalSuccess({
  srTitle,
  heading,
  description,
  chip,
  action,
}: SplitNavyModalSuccessProps) {
  return (
    <div className="cb-sch-success-card">
      <DialogPrimitive.Close aria-label="Close modal" className="cb-sch-success-close">
        <X aria-hidden="true" size={16} strokeWidth={2.2} />
      </DialogPrimitive.Close>

      <div className="cb-sch-success-body" role="status" aria-live="polite">
        <DialogPrimitive.Title className="sr-only">{srTitle}</DialogPrimitive.Title>
        <span className="cb-sch-success-circle" aria-hidden="true">
          <CheckCircle2 strokeWidth={2.1} />
        </span>
        <h2 className="cb-sch-success-title">{heading}</h2>
        <p className="cb-sch-success-desc">{description}</p>
        {chip}
      </div>

      <div className="cb-sch-success-footer">
        <div className="cb-sch-footer-actions">{action}</div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 440 72"
        preserveAspectRatio="none"
        className="cb-sch-success-wave"
      >
        <path
          d="M0 34 C95 8, 195 58, 310 30 C372 16, 412 20, 440 28 V72 H0 Z"
          fill="#edf4ff"
        />
        <path
          d="M0 48 C110 24, 215 66, 335 42 C384 32, 418 36, 440 42 V72 H0 Z"
          fill="#dfeaff"
        />
      </svg>
    </div>
  );
}

interface SplitNavyModalFieldProps {
  id?: string | undefined;
  label: string;
  required?: boolean;
  hint?: string | undefined;
  error?: string | undefined;
  className?: string | undefined;
  children: ReactNode | ((control: FieldControlProps) => ReactNode);
}

/**
 * Shared modal field wrapper reserving a message line below every control
 * so showing validation errors never shifts modal height.
 */
export function SplitNavyModalField({
  id,
  label,
  required = false,
  hint,
  error,
  className,
  children,
}: SplitNavyModalFieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = hint && !error ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const control: FieldControlProps = {
    id: controlId,
    "aria-describedby": errorId ?? hintId,
    "aria-invalid": error ? true : undefined,
    "aria-required": required ? true : undefined,
  };

  return (
    <div data-slot="field" className={cn("cb-modal-field flex flex-col", className)}>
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

      <div className="cb-modal-field-msg">
        {error ? (
          <span id={errorId} role="alert" className="cb-modal-field-error">
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className="cb-modal-field-hint">
            {hint}
          </span>
        ) : null}
      </div>
    </div>
  );
}
