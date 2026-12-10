interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** Подсказка или ошибка под полем. */
  hint?: string;
  error?: boolean;
}

export function TextField({ label, hint, error, id, className = "", ...rest }: TextFieldProps) {
  const inputId = id ?? rest.name;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-xs text-muted">
        {label}
      </label>
      <input
        id={inputId}
        className={`min-h-11 w-full min-w-0 rounded-xl border bg-background px-3 text-base text-foreground outline-none placeholder:text-muted focus:border-accent ${
          error ? "border-danger" : "border-border"
        }`}
        {...rest}
      />
      {hint && <span className={`text-xs ${error ? "text-danger" : "text-muted"}`}>{hint}</span>}
    </div>
  );
}
