"use client";

interface ChipOption<T extends string | number> {
  value: T;
  label: string;
}

interface ChipGroupProps<T extends string | number> {
  label: string;
  options: ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Растянуть чипы на всю ширину. */
  stretch?: boolean;
}

export function ChipGroup<T extends string | number>({ label, options, value, onChange, stretch }: ChipGroupProps<T>) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-xs text-muted">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={String(o.value)}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${stretch ? "flex-1" : ""} ${
                active
                  ? "border-chip-active bg-chip-active font-medium text-chip-active-foreground"
                  : "border-border-strong text-foreground hover:bg-surface-hover"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
