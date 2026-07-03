"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { services } from "@/data/services";
import QuoteForm from "@/components/QuoteForm";

export default function CartPage() {
  const { items, removeItem, updateQuantity, updateNotes, getServiceName } =
    useCart();

  const cartDetails = items.map((item) => {
    const service = services.find((s) => s.id === item.serviceId);
    return {
      name: getServiceName(item.serviceId),
      quantity: item.quantity,
      notes: item.notes,
      priceFrom: service?.priceFrom ?? 0,
      unit: service?.unit ?? "",
    };
  });

  const estimatedTotal = cartDetails.reduce(
    (sum, item) => sum + item.priceFrom * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-slate-300" />
        <h1 className="mt-6 text-2xl font-bold text-slate-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-slate-600">
          Browse our services and add dyeing orders to get started.
        </p>
        <Link
          href="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Browse Services
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900">Your Order Cart</h1>
        <p className="mt-2 text-slate-600">
          Review your selected services and submit a quote request.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            {items.map((item) => {
              const service = services.find((s) => s.id === item.serviceId);
              return (
                <div
                  key={item.serviceId}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {getServiceName(item.serviceId)}
                      </h3>
                      {service && (
                        <p className="mt-1 text-sm text-slate-500">
                          From ₹{service.priceFrom} {service.unit} · MOQ:{" "}
                          {service.moq}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.serviceId)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-500">Qty:</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.serviceId,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.serviceId, item.quantity + 1)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Add notes (color, quantity details...)"
                    value={item.notes ?? ""}
                    onChange={(e) =>
                      updateNotes(item.serviceId, e.target.value)
                    }
                    className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                </div>
              );
            })}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700">
                  Estimated starting total
                </span>
                <span className="text-xl font-bold text-teal-800">
                  ₹{estimatedTotal.toLocaleString("en-IN")}+
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Final pricing depends on color, material, and quantity. Submit a
                quote for exact rates.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Submit Quote Request
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Fill in your details to receive a formal quote for your cart
                items.
              </p>
              <div className="mt-6">
                <QuoteForm
                  showCartSummary
                  cartItems={cartDetails}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
