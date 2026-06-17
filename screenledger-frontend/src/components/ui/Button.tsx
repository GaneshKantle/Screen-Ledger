import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-slate-950 text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-amber-600",
  secondary:
    "border border-slate-200 bg-white text-slate-900 transition hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-50/70 focus-visible:outline-amber-600",
  ghost:
    "bg-transparent text-slate-700 transition hover:bg-white/70 hover:text-slate-950 focus-visible:outline-amber-600",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
        variantStyles[variant],
        className,
      )}
      type={type}
      {...props}
    />
  );
}

