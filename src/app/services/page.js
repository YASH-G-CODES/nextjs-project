import React from "react";

const services = [
  {
    title: "Website Development",
    description: "Simple and responsive websites for personal portfolios, small businesses, and new ideas.",
  },
  {
    title: "Landing Pages",
    description: "Clean pages that clearly explain your product, service, or project to visitors.",
  },
  {
    title: "Website Updates",
    description: "Help with improving existing pages, fixing small issues, and making layouts work better on mobile.",
  },
];

export default function Services() {
  return (
    <section className="bg-slate-50 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Services</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            I create straightforward websites with a focus on clean design, easy use, and responsive layouts.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">{service.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-slate-600">
          Have a project in mind? Please visit the Contact page to get in touch.
        </p>
      </div>
    </section>
  );
}
