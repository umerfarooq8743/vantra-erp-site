export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <span aria-hidden className="size-8 animate-spin rounded-full border-2 border-line-strong border-t-primary" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
