"use client";

import { useState } from "react";
import Link from "next/link";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;

    setSubmitting(true);
    setStatusMsg("");
    setIsError(false);

    try {
      await addDoc(collection(db, "newsletter_subscribers"), {
        email: cleanEmail,
        subscribed_at: serverTimestamp(),
      });
      setEmail("");
      setStatusMsg("Vielen Dank! Du bist jetzt für den Deal-Alarm angemeldet.");
    } catch (err) {
      console.error("Newsletter error:", err);
      setIsError(true);
      setStatusMsg("Anmeldung fehlgeschlagen. Bitte später erneut versuchen.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="w-full font-sans mt-20">
      <div className="bg-[#081628] py-8 px-4 sm:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute -right-6 -top-10 text-[150px] font-black text-white opacity-5 rotate-12 select-none pointer-events-none">
          %
        </div>
        <div className="absolute -left-6 -bottom-10 text-[100px] font-black text-[#ff6b00] opacity-10 -rotate-12 select-none pointer-events-none">
          %
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
              Keine Deals mehr verpassen
            </h3>
            <p className="text-gray-400 text-sm">
              Erhalte die besten Gutscheine und Angebote direkt in dein Postfach.
            </p>
            {statusMsg && (
              <p
                className={`text-xs font-semibold mt-2 ${
                  isError ? "text-red-400" : "text-emerald-400"
                }`}
              >
                {statusMsg}
              </p>
            )}
          </div>

          <form
            className="flex w-full md:w-auto max-w-md"
            onSubmit={handleNewsletterSubmit}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-Mail-Adresse eingeben"
              required
              className="flex-1 md:w-72 px-4 py-3 text-sm text-gray-900 bg-white rounded-l-lg outline-none focus:ring-2 focus:ring-inset focus:ring-[#ff6b00]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#ff6b00] hover:bg-[#e66000] text-white px-6 py-3 rounded-r-lg font-bold text-sm transition-colors flex items-center gap-2 whitespace-nowrap disabled:opacity-60"
            >
              {submitting ? "Lädt..." : "Jetzt anmelden"}
              <span className="text-lg leading-none">→</span>
            </button>
          </form>
        </div>
      </div>

      <div className="bg-[#0b1f38] pt-16 pb-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-6">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#ff6b00] to-[#ff4500] flex items-center justify-center text-white font-black text-xl shadow-lg">
                %
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                Gutschify
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed pr-4">
              Sparen. Sparen. Entdecken. Genießen.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm">
              Entdecken
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/gutscheine" className="hover:text-[#ff6b00] transition">
                  Gutscheine
                </Link>
              </li>
              <li>
                <Link href="/deals" className="hover:text-[#ff6b00] transition">
                  Deals
                </Link>
              </li>
              <li>
                <Link href="/shops" className="hover:text-[#ff6b00] transition">
                  Shops
                </Link>
              </li>
              <li>
                <Link
                  href="/gutscheine/kategorien"
                  className="hover:text-[#ff6b00] transition"
                >
                  Kategorien
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm">
              Kategorien
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link
                  href="/gutscheine/kategorien"
                  className="hover:text-[#ff6b00] transition"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  href="/gutscheine/kategorien"
                  className="hover:text-[#ff6b00] transition"
                >
                  Home &amp; Garden
                </Link>
              </li>
              <li>
                <Link
                  href="/gutscheine/kategorien"
                  className="hover:text-[#ff6b00] transition"
                >
                  Elektronik
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm">
              Service &amp; Rechtliches
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-[#ff6b00] transition">
                  Über Gutschify
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#ff6b00] transition">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/agb" className="hover:text-[#ff6b00] transition">
                  AGB
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-[#ff6b00] transition">
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-richtlinie"
                  className="hover:text-[#ff6b00] transition"
                >
                  Cookie-Richtlinie
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-hinweis"
                  className="hover:text-[#ff6b00] transition"
                >
                  Affiliate-Hinweis
                </Link>
              </li>
              <li>
                <Link href="/impressum" className="hover:text-[#ff6b00] transition">
                  Impressum
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm">
              Folge uns
            </h4>
            <div className="flex items-center gap-4 text-gray-400">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white transition"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/gutschify/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="hover:text-white transition"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a
                href="https://www.pinterest.com/Gutschify/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="hover:text-white transition"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#081628] border-t border-white/5 py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>© 2026 Gutschify.de - Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <Link href="/agb" className="hover:text-gray-300 transition">
              AGB
            </Link>
            <span>|</span>
            <Link href="/datenschutz" className="hover:text-gray-300 transition">
              Datenschutz
            </Link>
            <span>|</span>
            <Link
              href="/cookie-richtlinie"
              className="hover:text-gray-300 transition"
            >
              Cookie-Richtlinie
            </Link>
            <span>|</span>
            <Link
              href="/affiliate-hinweis"
              className="hover:text-gray-300 transition"
            >
              Affiliate-Hinweis
            </Link>
            <span>|</span>
            <Link href="/impressum" className="hover:text-gray-300 transition">
              Impressum
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}