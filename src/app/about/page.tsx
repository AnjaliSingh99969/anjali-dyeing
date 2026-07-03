import Link from "next/link";
import { Award, Target, Heart, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision",
    desc: "Every shade matched to your specification with documented color standards.",
  },
  {
    icon: Award,
    title: "Quality",
    desc: "Color-fastness and consistency tested on every batch before dispatch.",
  },
  {
    icon: Heart,
    title: "Partnership",
    desc: "We grow with our clients — from first sample to recurring bulk orders.",
  },
  {
    icon: Users,
    title: "Expertise",
    desc: "15+ years of dyeing experience across fabrics, garments, and trims.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            About AnjaliDyeing
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Delhi NCR&apos;s Trusted Dyeing Partner
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            AnjaliDyeing is a family-run textile dyeing business with two
            production units in Okhla, Delhi and Noida. For over 15 years, we
            have served fashion brands, garment exporters, boutiques, and
            manufacturers with reliable dyeing for fabrics, buttons, threads,
            dresses, and custom samples.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {value.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Our Story</h2>
            <div className="mt-4 space-y-4 text-slate-600 leading-relaxed">
              <p>
                Founded in Okhla Industrial Estate, AnjaliDyeing started as a
                small fabric dyeing unit serving local garment manufacturers.
                As demand grew, we expanded our capabilities to include button
                dyeing, thread dyeing, garment piece dyeing, and a dedicated
                color lab for sample development.
              </p>
              <p>
                Today, with units in both Okhla and Noida, we process orders
                for clients across Delhi NCR and pan-India. Our spectrophotometer
                lab, experienced dye masters, and quality control team ensure
                that every shade — from a single lab-dip to a 10-ton bulk run —
                meets your standards.
              </p>
              <p>
                Whether you&apos;re a startup fashion label needing 100 garment
                pieces dyed, or an export house requiring consistent bulk fabric
                colors, AnjaliDyeing is built to scale with you.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "15+", label: "Years in Business" },
              { value: "500+", label: "Clients Served" },
              { value: "2", label: "Production Units" },
              { value: "6", label: "Dyeing Services" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-teal-50 p-6 text-center"
              >
                <p className="text-3xl font-bold text-teal-800">{stat.value}</p>
                <p className="mt-1 text-sm text-teal-700">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl bg-slate-900 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Ready to dye your next collection? Request a quote or visit our
            Okhla or Noida unit for a factory tour.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/quote"
              className="rounded-xl bg-teal-500 px-8 py-3 text-sm font-semibold text-white hover:bg-teal-400"
            >
              Request a Quote
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/20 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
