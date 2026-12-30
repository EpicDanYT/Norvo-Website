"use client";

import { useEffect, useRef, useState } from "react";
import { site, packages, packageSlug, IDEA_KEY } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-[#7F7A6E] bg-[#FBF9F4] px-4 py-3 text-white placeholder:text-ink-soft focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // Start with the package or sample site the visitor picked on another page.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const fill = (name: string, value?: string) => {
      const el = form.elements.namedItem(name) as HTMLInputElement | null;
      if (el && value && !el.value) el.value = value;
    };
    const slug = new URLSearchParams(window.location.search).get("package");
    fill("package", packages.find((p) => packageSlug(p.name) === slug)?.name);
    try {
      const idea = JSON.parse(sessionStorage.getItem(IDEA_KEY) || "{}");
      fill("business", idea.business);
      fill("message", idea.message);
    } catch { /* nothing saved */ }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // No form service configured yet — open the visitor's email app instead.
    if (!site.formAccessKey) {
      const body = `Business: ${data.business || "-"}\nName: ${data.name || "-"}\nPhone: ${data.phone || "-"}\nPackage: ${data.package || "Not sure yet"}\n\n${data.message || ""}`;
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
      if (res.ok) {
        form.reset();
        try { sessionStorage.removeItem(IDEA_KEY); } catch { /* storage is off */ }
      }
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
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4">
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
            Phone <span className="text-ink-soft">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="package" className="mb-2 block text-sm font-medium text-ink-soft">
          Package
        </label>
        <select id="package" name="package" defaultValue="" className={`${field} [&>option]:text-black`}>
          <option value="">Not sure yet</option>
          {packages.map((p) => <option key={p.name} value={p.name}>{p.name} ({p.price.toLowerCase().replace("a$", "A$")})</option>)}
        </select>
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
      {status === "error" && (
        <p className="text-sm text-white">
          Your message did not send. Please email it to {site.email}.
        </p>
      )}
    </form>
  );
}
