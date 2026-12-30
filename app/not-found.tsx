import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center px-5 pt-32">
      <div className="panel mx-auto max-w-xl rounded-[1.6rem] p-8">
        <h1 className="font-serif text-4xl text-deep">This path is empty.</h1>
        <p className="mt-4">The page you asked for is not in this universe.</p>
        <Link href="/" className="hero-cta hero-cta--solid mt-6">
          Return home
        </Link>
      </div>
    </div>
  );
}
