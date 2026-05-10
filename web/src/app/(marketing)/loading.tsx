export default function MarketingLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[60vh] items-center justify-center"
    >
      <div
        className="h-10 w-10 rounded-full border-4 border-[var(--color-border)] border-t-[var(--color-accent)] animate-spin"
        aria-hidden="true"
      />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
