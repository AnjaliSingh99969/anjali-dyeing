"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Service } from "@/lib/types";
import { useCart } from "@/components/CartProvider";
import { useState } from "react";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(service.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-teal-200 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {service.popular && (
          <span className="absolute left-3 top-3 rounded-full bg-teal-700 px-3 py-1 text-xs font-semibold text-white">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {service.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-slate-100 px-2.5 py-1">
            MOQ: {service.moq}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1">
            {service.turnaround}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="text-xs text-slate-500">Starting from</span>
            <p className="text-lg font-bold text-teal-800">
              ₹{service.priceFrom}
              <span className="text-sm font-normal text-slate-500">
                {" "}
                {service.unit}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-teal-300 hover:text-teal-800"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              added
                ? "bg-green-600 text-white"
                : "bg-teal-700 text-white hover:bg-teal-800"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
