"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  Clock,
  Package,
} from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { useCart } from "@/components/CartProvider";

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = getServiceBySlug(slug);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  if (!service) notFound();

  const handleAdd = () => {
    addItem(service.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            {service.popular && (
              <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
                Popular Service
              </span>
            )}
            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              {service.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {service.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Package className="h-3.5 w-3.5" /> Starting Price
                </p>
                <p className="mt-1 text-lg font-bold text-teal-800">
                  ₹{service.priceFrom}
                  <span className="text-sm font-normal text-slate-500">
                    {" "}
                    {service.unit}
                  </span>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Package className="h-3.5 w-3.5" /> MOQ
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {service.moq}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> Turnaround
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {service.turnaround}
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition ${
                  added
                    ? "bg-green-600 text-white"
                    : "bg-teal-700 text-white hover:bg-teal-800"
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                {added ? "Added to Cart!" : "Add to Cart"}
              </button>
              <Link
                href={`/quote?service=${service.id}`}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-800"
              >
                Request Quote for This Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
