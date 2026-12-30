"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center px-5 pt-32">
      <div className="panel mx-auto max-w-xl rounded-[1.6rem] p-8">
        <h1 className="font-serif text-4xl text-deep">Something went quiet.</h1>
        <p className="mt-4">The page could not be rendered. You can try again.</p>
        <button type="button" onClick={reset} className="hero-cta hero-cta--solid mt-6">
          Try again
        </button>
      </div>
    </div>
  );
}
