export default function Loading() {
  return (
    <main aria-busy="true" className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8">
      <p className="sr-only">Loading…</p>
      <div className="animate-shimmer space-y-4">
        <div className="mx-auto h-3 w-40 rounded-full bg-surface" />
        <div className="mx-auto h-10 w-72 rounded-full bg-surface" />
        <div className="mx-auto h-64 max-w-xl rounded-3xl bg-surface" />
        <div className="mx-auto h-4 w-96 max-w-full rounded-full bg-surface" />
      </div>
    </main>
  );
}
