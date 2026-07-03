"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

interface QuoteFormProps {
  preselectedService?: string;
  showCartSummary?: boolean;
  cartItems?: { name: string; quantity: number; notes?: string }[];
}

export default function QuoteForm({
  preselectedService = "",
  showCartSummary = false,
  cartItems = [],
}: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    location: "okhla",
    serviceType: preselectedService,
    quantity: "",
    colorRequirement: "",
    fabricType: "",
    deadline: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
        <h3 className="mt-4 text-xl font-bold text-green-900">
          Quote Request Received!
        </h3>
        <p className="mt-2 text-green-700">
          Our team will contact you within 24 hours at{" "}
          <strong>{form.phone || form.email}</strong>.
        </p>
        <p className="mt-4 text-sm text-green-600">
          Reference: ADQ-{Date.now().toString().slice(-6)}
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {showCartSummary && cartItems.length > 0 && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
          <p className="text-sm font-semibold text-teal-900">Cart Items</p>
          <ul className="mt-2 space-y-1 text-sm text-teal-800">
            {cartItems.map((item, i) => (
              <li key={i}>
                {item.name} × {item.quantity}
                {item.notes && ` — ${item.notes}`}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Full Name *
          </label>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Company / Brand
          </label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            className={inputClass}
            placeholder="Company name"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Email *
          </label>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Phone *
          </label>
          <input
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="+91 98765 43210"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Preferred Unit
          </label>
          <select
            name="location"
            value={form.location}
            onChange={handleChange}
            className={inputClass}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} — {loc.city}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Service Type *
          </label>
          <select
            name="serviceType"
            required
            value={form.serviceType}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Quantity / MOQ
          </label>
          <input
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. 200 kg, 500 buttons"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Required Deadline
          </label>
          <input
            name="deadline"
            type="date"
            value={form.deadline}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Color Requirement
          </label>
          <input
            name="colorRequirement"
            value={form.colorRequirement}
            onChange={handleChange}
            className={inputClass}
            placeholder="Pantone code, swatch ref, or description"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Fabric / Material Type
          </label>
          <input
            name="fabricType"
            value={form.fabricType}
            onChange={handleChange}
            className={inputClass}
            placeholder="Cotton, polyester, resin button, etc."
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Additional Details
        </label>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className={inputClass}
          placeholder="Share swatch details, special requirements, or questions..."
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-800 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        Submit Quote Request
      </button>
    </form>
  );
}
