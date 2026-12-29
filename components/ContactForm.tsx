"use client";

import { FaPhone, FaWhatsapp } from "react-icons/fa6";
import { useState } from "react";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-white/5 px-4 py-3 text-white placeholder:text-ink-soft focus:border-amber focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // No form service configured yet — open the visitor's email app instead.
    if (!site.formAccessKey) {
      const body = `Business: ${data.business || "-"}\nName: ${data.name || "-"}\nPhone: ${data.phone || "-"}\n\n${data.message || ""}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Website enquiry: ${data.business || data.name || "new"}`
      )}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.formAccessKey,
          subject: `Website enquiry: ${data.business || data.name || "new"}`,
          ...data,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-line bg-white/5 p-8">
        <p className="text-xl font-semibold text-white">Your enquiry is on its way</p>
        <p className="mt-2 text-ink-soft">
          Voltion aims to reply within one business day. You can call {site.phoneDisplay} if your question is urgent.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-soft">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="business" className="mb-2 block text-sm font-medium text-ink-soft">
            Business name
          </label>
          <input id="business" name="business" required autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-soft">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-ink-soft">
            Phone <span className="text-white/55">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-soft">
          What does your business do, and what do you need?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Type here"
          className={field}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-amber disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      <div className="mt-3 rounded-2xl border border-line bg-white/[0.02] p-6">
        <p className="text-lg font-semibold text-white">Prefer to talk?</p>
        <p className="mt-1 text-sm text-ink-soft">Call or send a WhatsApp message for a free quote.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={`tel:${site.phoneE164}`} className="btn-ghost inline-flex items-center gap-2">
            <FaPhone aria-hidden="true" className="h-4 w-4 text-amber" />
            Call {site.phoneDisplay}
          </a>
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2">
            <FaWhatsapp aria-hidden="true" className="h-5 w-5 text-amber" />
            WhatsApp
          </a>
        </div>
      </div>
      {status === "error" && (
        <p className="text-sm text-white">
          Your message did not send. Please email it to {site.email}.
        </p>
      )}
    </form>
  );
}
