import React from "react";

export default function Hero() {
  return (
    <section className="bg-slate-900 text-white py-20 text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Helping Businesses Grow with Modern Websites & SEO
      </h2>
      <p className="text-lg max-w-2xl mx-auto mb-6">
        High-performing websites that bring real results.
      </p>
      <a
        href="#contact"
        className="bg-sky-500 hover:bg-sky-600 px-6 py-3 rounded-lg font-medium"
      >
        Get a Free Quote
      </a>
    </section>
  );
}
