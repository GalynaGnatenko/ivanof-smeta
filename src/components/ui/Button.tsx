type Variant = "primary" | "secondary" | "ghost" | "danger";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover font-semibold",
  secondary: "border border-border-strong text-foreground hover:bg-surface-hover",
  ghost: "text-muted hover:bg-surface-hover hover:text-foreground",
  danger: "text-danger hover:bg-surface-hover",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/** Кнопка. Высота не меньше 44 px — удобно нажимать пальцем. */
export function Button({ variant = "primary", className = "", type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...rest}
    />
  );
}

export const buttonClasses = (variant: Variant = "primary", className = "") =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm transition-colors ${VARIANTS[variant]} ${className}`;
