"use client";

import { useState } from "react";
import ServiceCard from "@/components/ServiceCard";
import { services, categoryLabels } from "@/data/services";

const categories = ["all", ...Object.keys(categoryLabels)];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Services Catalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Professional Dyeing Services
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Browse our full range of dyeing services. Add items to your cart and
            request a quote, or contact us for custom requirements.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-teal-700 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat === "all" ? "All Services" : categoryLabels[cat]}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-slate-500">
            No services found in this category.
          </p>
        )}
      </div>
    </div>
  );
}
