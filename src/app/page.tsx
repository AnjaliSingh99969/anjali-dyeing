import Link from "next/link";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Features from "@/components/Features";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const popularServices = services.filter((s) => s.popular);

  return (
    <>
      <Hero />
      <StatsBar />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
                Our Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Dyeing Solutions for Every Need
              </h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                From fabric rolls to finished garments, buttons to embroidery
                threads — we dye it all with precision and care.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <Features />

      <section className="bg-teal-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Start Your Dyeing Order?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
            Get a custom quote in 24 hours. Send us your swatch, quantity, and
            deadline — we&apos;ll handle the rest.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/quote"
              className="inline-flex rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-teal-800 transition hover:bg-teal-50"
            >
              Request a Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Visit Our Units
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
