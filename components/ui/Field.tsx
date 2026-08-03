"use client";

import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useId } from "react";
import { cx } from "@/lib/utils";
import { IconCheck, IconChevron } from "./Icons";

const control =
  "peer w-full border-b border-forest/20 bg-transparent pb-2.5 pt-1 text-base text-ink " +
  "placeholder:text-faint/80 transition-colors duration-400 " +
  "focus:border-gold focus:outline-none " +
  "aria-[invalid=true]:border-danger";

function Shell({
  label,
  hint,
  error,
  id,
  children,
  className,
}: {
  label?: string;
  hint?: string;
  error?: string;
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("w-full", className)}>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-2xs font-medium uppercase tracking-[0.18em] text-muted"
        >
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="mt-1.5 text-2xs text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-2xs text-faint">{hint}</p>
      ) : null}
    </div>
  );
}

export function Input({
  label,
  hint,
  error,
  className,
  ...rest
}: { label?: string; hint?: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <Shell label={label} hint={hint} error={error} id={id} className={className}>
      <input id={id} aria-invalid={!!error} className={control} {...rest} />
    </Shell>
  );
}

export function Textarea({
  label,
  hint,
  error,
  className,
  ...rest
}: { label?: string; hint?: string; error?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <Shell label={label} hint={hint} error={error} id={id} className={className}>
      <textarea
        id={id}
        rows={4}
        aria-invalid={!!error}
        className={cx(control, "resize-y")}
        {...rest}
      />
    </Shell>
  );
}

export function Select({
  label,
  hint,
  error,
  className,
  children,
  ...rest
}: { label?: string; hint?: string; error?: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <Shell label={label} hint={hint} error={error} id={id} className={className}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={!!error}
          className={cx(control, "cursor-pointer appearance-none pr-8")}
          {...rest}
        >
          {children}
        </select>
        <IconChevron
          className="pointer-events-none absolute right-1 top-1 rotate-90 text-muted"
          width={16}
          height={16}
        />
      </div>
    </Shell>
  );
}

export function Checkbox({
  label,
  className,
  ...rest
}: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <label
      htmlFor={id}
      className={cx("group flex cursor-pointer items-start gap-3 text-sm", className)}
    >
      <span className="relative mt-0.5 grid size-[18px] shrink-0 place-items-center border border-forest/30 transition-colors duration-300 group-hover:border-forest/60 has-[:checked]:border-forest has-[:checked]:bg-forest">
        <input id={id} type="checkbox" className="peer sr-only" {...rest} />
        <IconCheck
          width={13}
          height={13}
          strokeWidth={2}
          className="scale-50 text-cream opacity-0 transition-all duration-300 peer-checked:scale-100 peer-checked:opacity-100"
        />
      </span>
      <span className="text-ink-soft">{label}</span>
    </label>
  );
}

export function Radio({
  label,
  description,
  className,
  ...rest
}: { label: ReactNode; description?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <label
      htmlFor={id}
      className={cx(
        "flex cursor-pointer items-start gap-3.5 border border-forest/12 p-4 transition-all duration-400",
        "hover:border-forest/35 has-[:checked]:border-forest has-[:checked]:bg-forest-tint/60",
        className,
      )}
    >
      <span className="relative mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-pill border border-forest/30 transition-colors has-[:checked]:border-forest">
        <input id={id} type="radio" className="peer sr-only" {...rest} />
        <span className="size-2.5 scale-0 rounded-pill bg-forest transition-transform duration-300 peer-checked:scale-100" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-forest-deep">{label}</span>
        {description && (
          <span className="mt-0.5 block text-2xs text-muted">{description}</span>
        )}
      </span>
    </label>
  );
}

/** Sélecteur de quantité compact. */
export function Quantity({
  value,
  onChange,
  min = 1,
  max = 10,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex h-12 items-center border border-forest/20">
      <button
        type="button"
        aria-label="Diminuer la quantité"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="grid h-full w-11 place-items-center text-lg text-ink-soft transition-colors hover:text-forest disabled:opacity-25"
      >
        −
      </button>
      <span className="tnum w-8 text-center text-sm" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Augmenter la quantité"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="grid h-full w-11 place-items-center text-lg text-ink-soft transition-colors hover:text-forest disabled:opacity-25"
      >
        +
      </button>
    </div>
  );
}
