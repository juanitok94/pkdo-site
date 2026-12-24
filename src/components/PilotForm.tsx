"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

const KINDS = [
  "Coffee shop or cafe",
  "Ice cream or dessert",
  "Bakery",
  "Salon, nails or spa",
  "Barbershop",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-[#ddd6cc] bg-white px-4 py-3 text-base text-[#1a1410] placeholder:text-[#1a1410]/35 focus:outline-none focus:border-[#bf5a38] focus:ring-2 focus:ring-[#bf5a38]/20";
const labelClass = "block text-sm font-semibold text-[#3d3530] mb-1.5";

/**
 * The site is a static export with no form backend, so this builds an email to
 * John in the visitor's own mail app, the same way every Get in touch link works.
 */
export function PilotForm() {
  const [shop, setShop] = useState("");
  const [owner, setOwner] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [kind, setKind] = useState(KINDS[0]);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!shop.trim() || !owner.trim()) {
      setError("Please add your shop's name and your name.");
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError("Please add a phone number or an email so we can reach you.");
      return;
    }
    setError("");
    // Kind of shop only. No names, phone numbers or emails go to analytics.
    track("pilot_form_submit", { shop_kind: kind });
    const subject = `Brew Loyalty free trial: ${shop.trim()}`;
    const body = [
      "Hi John, I'd like to start a Brew Loyalty free trial.",
      "",
      `Shop: ${shop.trim()}`,
      `Kind of shop: ${kind}`,
      `Owner: ${owner.trim()}`,
      `Phone: ${phone.trim() || "-"}`,
      `Email: ${email.trim() || "-"}`,
    ].join("\n");
    window.location.href = `mailto:john@peachykeandev.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="shop" className={labelClass}>Shop name</label>
        <input id="shop" name="shop" className={inputClass} value={shop}
          onChange={(e) => setShop(e.target.value)} autoComplete="organization" required />
      </div>
      <div>
        <label htmlFor="kind" className={labelClass}>Kind of shop</label>
        <select id="kind" name="kind" className={inputClass} value={kind}
          onChange={(e) => setKind(e.target.value)}>
          {KINDS.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="owner" className={labelClass}>Your name</label>
        <input id="owner" name="owner" className={inputClass} value={owner}
          onChange={(e) => setOwner(e.target.value)} autoComplete="name" required />
      </div>
      <div>
        <label htmlFor="phone" className={labelClass}>Phone</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" className={inputClass} value={phone}
          onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="(828) 555-0123" />
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input id="email" name="email" type="email" inputMode="email" className={inputClass} value={email}
          onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-[#9a4628]">{error}</p>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center text-base font-semibold px-6 py-3.5 rounded-full text-white hover:opacity-90 transition-opacity"
        style={{ background: "#bf5a38" }}
      >
        Start my free trial
      </button>

      {sent ? (
        <p role="status" className="text-sm text-[#1a1410] opacity-75 leading-relaxed">
          Your email app should open with everything filled in. Press send and
          John will be in touch. If it didn&rsquo;t open, email{" "}
          <a className="font-semibold underline underline-offset-4" href="mailto:john@peachykeandev.com">
            john@peachykeandev.com
          </a>.
        </p>
      ) : (
        <p className="text-xs text-[#1a1410] opacity-55 leading-relaxed">
          This opens your email app with your details filled in, ready to send.
        </p>
      )}
    </form>
  );
}
