"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { locations } from "@/data/locations";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20";

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Contact Us
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Visit Our Units in Okhla & Noida
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Drop by for a factory visit, send us a swatch, or reach out with
            questions. We&apos;re here to help with all your dyeing needs.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-[16/9] w-full">
                <iframe
                  title={`Map of ${loc.name}`}
                  src={loc.mapEmbed}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-slate-900">{loc.name}</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    {loc.address}, {loc.city}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-teal-600" />
                    <a href={`tel:${loc.phone.replace(/\s/g, "")}`} className="hover:text-teal-700">
                      {loc.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-teal-600" />
                    <a href={`mailto:${loc.email}`} className="hover:text-teal-700">
                      {loc.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-teal-600" />
                    {loc.hours}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Send a Message</h2>
            <p className="mt-2 text-slate-600">
              Have a question? Fill out the form and we&apos;ll get back to you
              promptly.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
                <CheckCircle className="mx-auto h-10 w-10 text-green-600" />
                <p className="mt-3 font-semibold text-green-900">
                  Message sent successfully!
                </p>
                <p className="mt-1 text-sm text-green-700">
                  We&apos;ll respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="Phone number"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email address"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                />
                <input
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass}
                />
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={handleChange}
                  className={inputClass}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="rounded-2xl bg-teal-800 p-8 text-white">
            <h2 className="text-2xl font-bold">Factory Visits Welcome</h2>
            <p className="mt-4 leading-relaxed text-teal-100">
              We encourage clients to visit our Okhla and Noida units. See our
              dyeing lines, color lab, and quality control processes firsthand.
              Schedule a visit by calling either unit or submitting a quote
              request.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-teal-100">
              <li>• Bring fabric swatches for instant shade discussion</li>
              <li>• Meet our color lab team for Pantone matching</li>
              <li>• Tour bulk dyeing and sample development lines</li>
              <li>• Discuss MOQ, pricing, and timelines in person</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
