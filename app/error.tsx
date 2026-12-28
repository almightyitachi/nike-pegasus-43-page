"use client";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="page load-error" role="alert">
      <p>We couldn&apos;t load sizes and stock.</p>
      <button type="button" className="primary" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
