import Link from "next/link";

export default function ProductDetailsPage({ params }) {
  const pid = params?.pid || "000";

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
              Product Details
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              Product #{pid}
            </h1>
          </div>

          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to Pricing
          </Link>
        </div>

        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[320px]">
              <img
                src="https://www.godrejproperties.com/_next/image?url=https%3A%2F%2Fgplwebsitecdnblob.blob.core.windows.net%2Fgodrej-cdn%2FImages%2Fmahalaxmi-web-p-1920x900-03-copy-cmh3arqkp0006wuphhgb3a5fb-cmrjc61ag000w13phan3e2tsh.webp&w=1600&q=50"
                alt="Product details"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
                Available
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  Residential
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  Bandra West, Mumbai
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold sm:text-4xl">
                    Premium Property Details
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                    Modern living with elegant design, great connectivity, and premium amenities.
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                    Starting from
                  </p>
                  <p className="mt-1 text-2xl font-bold text-cyan-300">$4,20,000</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-4 text-center text-sm font-medium">
                  3 Bedrooms
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-4 text-center text-sm font-medium">
                  2 Bathrooms
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-4 text-center text-sm font-medium">
                  1 Balcony
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-4 text-center text-sm font-medium">
                  1200 sq.ft
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Property ID
                  </p>
                  <p className="mt-2 text-base font-semibold">PID-{pid}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Possession
                  </p>
                  <p className="mt-2 text-base font-semibold">Ready to Move</p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold">Highlights</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  <li className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                    <span>Floor-to-ceiling windows with natural light</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                    <span>Smart home ready interior planning</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                    <span>Covered parking and secure access</span>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <button className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                  Book Visit
                </button>
                <button className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
