"use client";

// Error boundary: shown automatically if a page throws while rendering.
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <h1>Something went wrong</h1>
      <p className="form-error">{error.message}</p>
      <button className="btn btn-primary" onClick={() => reset()}>
        Try again
      </button>
    </>
  );
}
