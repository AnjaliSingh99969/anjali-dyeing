import Link from "next/link";
import { Droplets, MapPin, Phone, Mail } from "lucide-react";
import { locations } from "@/data/locations";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
                <Droplets className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white">
                Anjali<span className="text-teal-400">Dyeing</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Delhi NCR&apos;s trusted partner for fabric, button, thread, and
              garment dyeing. Two units in Okhla and Noida serving fashion
              brands, exporters, and manufacturers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-teal-400">
                  Fabric & Cloth Dyeing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-teal-400">
                  Button Dyeing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-teal-400">
                  Thread & Yarn Dyeing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-teal-400">
                  Garment Dyeing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-teal-400">
                  Sample Development
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/quote" className="hover:text-teal-400">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-teal-400">
                  Order Cart
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-teal-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-400">
                  Contact & Locations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Units
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              {locations.map((loc) => (
                <div key={loc.id}>
                  <p className="font-medium text-white">{loc.name}</p>
                  <p className="mt-1 flex items-start gap-1.5 text-slate-400">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {loc.address}, {loc.city}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    {loc.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    {loc.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} AnjaliDyeing. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Okhla, Delhi · Noida, UP
          </p>
        </div>
      </div>
    </footer>
  );
}
