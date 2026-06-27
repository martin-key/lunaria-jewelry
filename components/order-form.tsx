"use client";

import { useActionState } from "react";
import { submitOrder } from "@/app/actions";
import { initialOrderState } from "@/lib/order-state";
import type { Product } from "@/lib/types";
import { Check } from "./icons";
import { useOrderSelection } from "./order-context";

export function OrderForm({ products }: { products: Product[] }) {
  const { selectedPiece, setSelectedPiece } = useOrderSelection();
  const [state, formAction, pending] = useActionState(
    submitOrder,
    initialOrderState,
  );

  const errors = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <section id="order" className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-xl px-5 sm:px-8">
          <div className="rounded-3xl border border-sand/70 bg-linen p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-cream">
              <Check className="h-8 w-8" />
            </div>
            <h2 className="mt-6 font-serif text-3xl font-semibold text-ink">
              Order received
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {state.message}
            </p>
            <a
              href="#collection"
              className="mt-8 inline-block rounded-full border border-terracotta px-6 py-2.5 text-sm font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
            >
              Back to the collection
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-xl px-5 sm:px-8">
        <div className="text-center">
          <p className="eyebrow mb-4">Order &amp; contact</p>
          <h2 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
            Place an order or say hello
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Tell me which piece you&apos;d like, or just ask a question — I read
            and reply to every message myself.
          </p>
        </div>

        {state.status === "error" && (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-terracotta/40 bg-terracotta-soft/50 px-5 py-4 text-sm font-medium text-terracotta-dark"
          >
            {state.message}
          </div>
        )}

        <form action={formAction} className="mt-8 space-y-5" noValidate>
          {/* Honeypot — hidden from people, tempting to bots */}
          <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
            <label>
              Company
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" error={errors.name} htmlFor="name">
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Maria Ivanova"
                className={inputClass(errors.name)}
              />
            </Field>

            <Field label="Email" error={errors.email} htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass(errors.email)}
              />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Phone"
              optional
              error={errors.phone}
              htmlFor="phone"
            >
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+359 …"
                className={inputClass(errors.phone)}
              />
            </Field>

            <Field label="Quantity" error={errors.quantity} htmlFor="quantity">
              <input
                id="quantity"
                name="quantity"
                type="number"
                min={1}
                max={50}
                defaultValue={1}
                required
                className={inputClass(errors.quantity)}
              />
            </Field>
          </div>

          <Field label="Which piece?" error={errors.piece} htmlFor="piece">
            <select
              id="piece"
              name="piece"
              required
              value={selectedPiece}
              onChange={(e) => setSelectedPiece(e.target.value)}
              className={inputClass(errors.piece)}
            >
              <option value="" disabled>
                Choose a piece…
              </option>
              {products.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} — €{p.price}
                </option>
              ))}
              <option value="Not sure yet / a question">
                Not sure yet / a question
              </option>
            </select>
          </Field>

          <Field
            label="Message"
            optional
            error={errors.message}
            htmlFor="message"
          >
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Anything you'd like me to know — sizing, a gift note, a question…"
              className={inputClass(errors.message)}
            />
          </Field>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold tracking-wide text-cream shadow-sm transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending ? "Sending…" : "Send my order"}
          </button>

          <p className="text-center text-xs text-ink-soft">
            No payment is taken here — I&apos;ll reply to confirm the details
            and arrange delivery.
          </p>
        </form>
      </div>
    </section>
  );
}

/* ---- small presentational helpers ---- */

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-ink"
      >
        {label}
        {optional && (
          <span className="ml-1 font-normal text-ink-soft">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-terracotta-dark">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(error?: string): string {
  return [
    "w-full rounded-xl border bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60",
    "outline-none transition-colors focus:ring-2 focus:ring-terracotta/30",
    error
      ? "border-terracotta focus:border-terracotta"
      : "border-sand focus:border-terracotta",
  ].join(" ");
}
