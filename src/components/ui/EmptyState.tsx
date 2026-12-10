interface EmptyStateProps {
  children: React.ReactNode;
}

export function EmptyState({ children }: EmptyStateProps) {
  return <p className="rounded-2xl border border-dashed border-border-strong px-4 py-10 text-center text-sm text-muted">{children}</p>;
}
