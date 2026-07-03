import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Spectrophotometer-equipped color lab",
  "Reactive, disperse & pigment dye systems",
  "Okhla & Noida units for faster logistics",
  "Lab-dips approved before bulk runs",
  "Dedicated account manager for bulk orders",
  "Secure payments & transparent pricing",
];

export default function Features() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
              Why AnjaliDyeing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by Fashion Brands Across Delhi NCR
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              From a single lab-dip to 10,000 kg bulk runs, we combine
              decades of dyeing expertise with modern color technology —
              so your shades stay consistent, batch after batch.
            </p>

            <ul className="mt-8 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="mt-8 inline-flex rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Learn About Us
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80",
                label: "Color Lab",
              },
              {
                img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
                label: "Fabric Dyeing",
              },
              {
                img: "https://images.unsplash.com/photo-1605727216801-e27ce3625433?w=600&q=80",
                label: "Thread Dyeing",
              },
              {
                img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
                label: "Garment Dyeing",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="relative aspect-square overflow-hidden rounded-2xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.img}
                  alt={item.label}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
