"use client";

import { useState } from "react";
import Link from "next/link";

// =========================================================================
// APNA WHATSAPP NUMBER YAHAN LIKHEIN (Country Code ke sath, + ya spaces ke bina)
// Example Pakistan: "923001234567"
// Example Germany:  "4915112345678"
// =========================================================================
const WHATSAPP_NUMBER = "923000000000";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [sentNotice, setSentNotice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSentNotice("");

    const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
    if (!cleanNumber || cleanNumber.length < 8 || cleanNumber === "923000000000") {
      setErrorMsg(
        "Bitte zuerst in src/app/gutscheine/kontakt/page.js die echte WhatsApp-Nummer (WHATSAPP_NUMBER) eintragen."
      );
      return;
    }

    const lines = [
      "*Neue Kontaktanfrage – Gutschify*",
      "",
      `*Name:* ${name.trim()}`,
      `*E-Mail:* ${email.trim()}`,
      `*Betreff:* ${subject.trim()}`,
      message.trim() ? `*Nachricht:*\n${message.trim()}` : "",
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSentNotice(
      "WhatsApp wurde mit Ihrer Nachricht geöffnet. Falls sich kein Fenster geöffnet hat, prüfen Sie bitte Ihren Pop-up-Blocker."
    );
  };

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      {/* Top Hero */}
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-14 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-3">
            Kontakt
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            So erreichen Sie uns
          </h1>
          <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
            Wir sind für Sie da! Wenn Sie Fragen, Feedback oder Anfragen zu
            Partnerschaften haben, können Sie sich jederzeit gerne an das
            Gutschify-Team wenden.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Info Card */}
          <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-5">
            <div>
              <h2 className="text-xl font-black text-[#0b1f38]">
                So erreichen Sie uns
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-2">
                Wir sind für Sie da! Wenn Sie Fragen, Feedback oder Anfragen zu
                Partnerschaften haben, können Sie sich jederzeit gerne an das
                Gutschify-Team wenden.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                E-Mail
              </p>
              <a
                href="mailto:hellogutschify@gmail.com"
                className="text-sm sm:text-base font-bold text-[#ff6b00] hover:underline break-all"
              >
                hellogutschify@gmail.com
              </a>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Wir bemühen uns, alle Anfragen so schnell wie möglich zu
              beantworten – in der Regel innerhalb von 1–2 Werktagen.
            </p>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
              <Link
                href="/gutscheine/über-uns"
                className="text-[#0b1f38] hover:text-[#ff6b00] transition"
              >
                ← Über uns
              </Link>
              <Link
                href="/gutscheine"
                className="text-[#ff6b00] hover:underline"
              >
                Zu den Gutscheinen →
              </Link>
            </div>
          </aside>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
            {errorMsg && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold">
                {errorMsg}
              </div>
            )}

            {sentNotice && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold">
                {sentNotice}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-bold text-[#0b1f38] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#0b1f38] outline-none focus:bg-white focus:border-[#ff6b00] focus:ring-2 focus:ring-[#ff6b00]/20 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-bold text-[#0b1f38] mb-1.5"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#0b1f38] outline-none focus:bg-white focus:border-[#ff6b00] focus:ring-2 focus:ring-[#ff6b00]/20 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-bold text-[#0b1f38] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#0b1f38] outline-none focus:bg-white focus:border-[#ff6b00] focus:ring-2 focus:ring-[#ff6b00]/20 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-bold text-[#0b1f38] mb-1.5"
                >
                  Your message (optional)
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#0b1f38] outline-none focus:bg-white focus:border-[#ff6b00] focus:ring-2 focus:ring-[#ff6b00]/20 transition resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-sm tracking-wide uppercase px-8 py-3.5 rounded-xl shadow-md shadow-orange-500/20 transition cursor-pointer"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}