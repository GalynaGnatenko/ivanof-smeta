"use client";

interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Switch({ label, checked, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-sm"
    >
      {label}
      <span className={`flex h-[26px] w-11 shrink-0 rounded-full p-[3px] transition-colors ${checked ? "justify-end bg-accent" : "justify-start bg-border-strong"}`}>
        <span className="size-5 rounded-full bg-foreground" />
      </span>
    </button>
  );
}
