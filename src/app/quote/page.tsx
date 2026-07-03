"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, Clock } from "lucide-react";

function QuoteContent() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";

  return (
    <QuoteForm preselectedService={preselectedService} />
  );
}

export default function QuotePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
              Get a Quote
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Request a Custom Quote
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Tell us about your dyeing requirements and our team will respond
              with pricing, timeline, and lab-dip options within 24 hours.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-semibold text-slate-900">What happens next?</h3>
              <ol className="space-y-3 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    1
                  </span>
                  We review your requirements and contact you
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    2
                  </span>
                  Lab-dip or sample produced for your approval
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    3
                  </span>
                  Bulk production begins after shade sign-off
                </li>
              </ol>

              <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
                <p className="flex items-center gap-2 text-slate-600">
                  <Phone className="h-4 w-4 text-teal-600" />
                  +91 98765 43210 (Okhla)
                </p>
                <p className="flex items-center gap-2 text-slate-600">
                  <Mail className="h-4 w-4 text-teal-600" />
                  quotes@anjalidyeing.com
                </p>
                <p className="flex items-center gap-2 text-slate-600">
                  <Clock className="h-4 w-4 text-teal-600" />
                  Response within 24 hours
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-slate-100" />}>
                <QuoteContent />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
