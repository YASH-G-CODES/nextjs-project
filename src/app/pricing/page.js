import Link from "next/link";

const plans = [
  {
    name: "Starter Website",
    description: "For a personal portfolio or a simple first website.",
    features: ["Up to 3 pages", "Mobile-friendly layout", "Contact section"],
  },
  {
    name: "Business Website",
    description: "For small businesses that need a clear online presence.",
    features: ["Up to 6 pages", "Services and project sections", "Responsive design"],
    featured: true,
  },
  {
    name: "Custom Project",
    description: "For a larger idea or a website with specific requirements.",
    features: ["Custom page structure", "Flexible design", "Project-based quote"],
  },
];

export default function PricingPage() {
  return (
    <section className="bg-slate-50 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Website Packages</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Every project is different, so the final price depends on your pages, content, and requirements.
            Choose a package as a starting point and contact me for a quote.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-xl border p-6 shadow-sm ${plan.featured ? "border-indigo-500 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-900"}`}
            >
              <h2 className="text-xl font-semibold">{plan.name}</h2>
              <p className={`mt-3 min-h-14 leading-7 ${plan.featured ? "text-indigo-100" : "text-slate-600"}`}>{plan.description}</p>
              <ul className={`mt-6 space-y-3 border-t pt-5 text-sm ${plan.featured ? "border-indigo-400 text-indigo-50" : "border-slate-200 text-slate-600"}`}>
                {plan.features.map((feature) => <li key={feature}>✓ {feature}</li>)}
              </ul>
              <Link href="/contact" className={`mt-7 inline-block rounded-lg px-4 py-2.5 text-sm font-semibold transition ${plan.featured ? "bg-white text-indigo-700 hover:bg-indigo-50" : "bg-slate-900 text-white hover:bg-slate-700"}`}>
                Request a quote
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
