import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-6 py-16">
      <section className="w-full max-w-xl text-center">
        <p className="text-sm font-semibold tracking-[0.3em] text-indigo-600">ERROR 404</p>
        <h1 className="mt-4 text-6xl font-bold tracking-tight text-slate-900 sm:text-8xl">
          Page not found
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-7 text-slate-600 sm:text-lg">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </p>
        <div className="mt-10 flex justify-center">
          <Link
            href="/"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
