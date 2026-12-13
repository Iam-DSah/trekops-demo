"use client";

import { useEffect, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { X } from "lucide-react";
import { initials } from "@/lib/format";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export type Tone = "neutral" | "ok" | "warn" | "bad" | "accent" | "info";

const tones: Record<Tone, string> = {
  neutral: "bg-ink/8 text-muted",
  ok: "bg-ok/12 text-ok",
  warn: "bg-warn/14 text-warn",
  bad: "bg-bad/12 text-bad",
  accent: "bg-accent-soft text-accent",
  info: "bg-info/12 text-info",
};

export function Badge({ tone = "neutral", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[13px] font-medium leading-5",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

type Variant = "primary" | "accent" | "ghost" | "outline";

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" }) {
  const v: Record<Variant, string> = {
    primary: "bg-ink text-bg hover:opacity-90",
    accent: "bg-accent text-accent-ink hover:opacity-90",
    ghost: "text-ink hover:bg-panel",
    outline: "border border-line bg-bg text-ink hover:bg-panel",
  };
  return (
    <button
      type={type}
      {...p}
      className={cx(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-4 text-[15px]",
        v[variant],
        className,
      )}
    />
  );
}

export function Card({ className, children, ...p }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...p} className={cx("rounded-xl border border-line bg-bg", className)}>
      {children}
    </div>
  );
}

const avatarColours = ["#c92b3a", "#1f5fa8", "#17774c", "#9a5800", "#0e7c86", "#3d4f61"];

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, background: avatarColours[h % avatarColours.length], fontSize: size * 0.38 }}
      className="inline-grid shrink-0 place-items-center rounded-full font-semibold text-white"
    >
      {initials(name)}
    </span>
  );
}

export function Logo({ className, mark = 28 }: { className?: string; mark?: number }) {
  return (
    <span className={cx("inline-flex items-center gap-2 font-display text-[22px] font-bold", className)}>
      <svg viewBox="0 0 32 32" width={mark} height={mark} aria-hidden>
        <rect width="32" height="32" rx="8" fill="var(--accent)" />
        <path d="M4.5 24.5 12.8 10.5 17.2 17.4 20.4 13 27.5 24.5Z" fill="#fff" />
        <path d="M12.8 10.5 15.3 14.6 13 13.8 10.6 15Z" fill="var(--accent)" opacity=".45" />
      </svg>
      TrekOps
    </span>
  );
}

export function Stat({ label, value, sub, tone }: { label: string; value: ReactNode; sub?: ReactNode; tone?: Tone }) {
  return (
    <Card className="p-4">
      <div className="text-sm text-muted">{label}</div>
      <div className="mt-1 font-display text-[28px] font-bold leading-none">{value}</div>
      {sub && (
        <div className={cx("mt-2 text-[13px]", tone === "bad" ? "text-bad" : tone === "warn" ? "text-warn" : tone === "ok" ? "text-ok" : "text-muted")}>
          {sub}
        </div>
      )}
    </Card>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  tour,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  tour?: string;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate/60 p-0 sm:items-center sm:p-6" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-tour={tour}
        onMouseDown={(e) => e.stopPropagation()}
        className={cx(
          "rise flex max-h-[92vh] w-full flex-col rounded-t-2xl border border-line bg-bg shadow-2xl sm:rounded-2xl",
          wide ? "sm:max-w-2xl" : "sm:max-w-lg",
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <h3 className="text-xl font-bold">{title}</h3>
          <button aria-label="Close" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-panel">
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

export function SampleNote({ children = "Sample data", className }: { children?: ReactNode; className?: string }) {
  return <p className={cx("text-[13px] text-muted", className)}>{children}</p>;
}
