"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const SPECIAL_FAQS = [
  {
    q: "Wie funktionieren die Gutscheincodes auf der Sonderangebote-Seite?",
    a: "Klicken Sie bei Ihrem gewünschten Angebot einfach auf „Gutscheincode anzeigen“. Der Rabattcode wird Ihnen direkt angezeigt und lässt sich mit einem Klick kopieren, um ihn im Warenkorb des jeweiligen Online-Shops einzulösen.",
  },
  {
    q: "Wie lange sind die Sonderangebote und Blitz-Deals gültig?",
    a: "Die Gültigkeitsdauer hängt vom jeweiligen Partner-Shop und der aktuellen Aktion ab. Viele unserer Sonderangebote sind zeitlich begrenzt – das genaue Ablaufdatum sehen Sie direkt auf jeder Deal-Karte.",
  },
  {
    q: "Kann ich mehrere Gutscheincodes miteinander kombinieren?",
    a: "In den meisten Online-Shops kann pro Bestellung nur ein Aktionscode eingelöst werden. Oft lassen sich unsere Gutscheincodes jedoch zusätzlich auf bereits reduzierte Sale-Artikel anwenden.",
  },
  {
    q: "Gelten die Rabatte für das gesamte Sortiment?",
    a: "Einige Codes gelten shopweit, andere sind auf bestimmte Kategorien oder einen Mindestbestellwert beschränkt. Alle genauen Einlösebedingungen finden Sie transparent unter jedem Angebot.",
  },
  {
    q: "Wie oft werden neue Sonderangebote hinzugefügt?",
    a: "Unsere Redaktion prüft und aktualisiert die Sonderangebote täglich, damit abgelaufene Aktionen sofort entfernt werden und Sie immer die besten aktuellen Deals finden.",
  },
  {
    q: "Was kann ich tun, wenn ein Gutscheincode einmal nicht funktioniert?",
    a: "Prüfen Sie zunächst, ob der Mindestbestellwert erreicht wurde oder bestimmte Marken ausgeschlossen sind. Sollte ein Code dennoch nicht greifen, nutzen Sie einfach eines der alternativen Angebote desselben Shops.",
  },
];

// Custom Inline SVG Icons (Zero Emojis)
const Icons = {
  Flame: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-3.545 3.75 3.75 0 013.255 3.717z" />
    </svg>
  ),
  Ticket: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
  Clock: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Sparkles: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  CheckCircle: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Copy: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  ),
  ExternalLink: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  ChevronDown: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

export default function SpecialOffersPage() {
  const [stores, setStores] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("all"); // all | exclusive | code | deal
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Newsletter state
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  // Live Daily Countdown (resets smoothly at midnight)
  const [timeLeft, setTimeLeft] = useState({ h: "08", m: "42", s: "19" });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(23, 59, 59, 999);
      const diff = Math.max(0, midnight.getTime() - now.getTime());

      const h = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
      const m = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
      const s = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
      setTimeLeft({ h, m, s });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  // 100% Live Firebase Fetch (Stores + Vouchers)
  useEffect(() => {
    const fetchSpecialOffers = async () => {
      setLoading(true);
      try {
        const [storeSnap, voucherSnap] = await Promise.all([
          getDocs(collection(db, "voucher_stores")),
          getDocs(collection(db, "vouchers")),
        ]);

        const storesList = storeSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0));

        const vouchersList = voucherSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => {
            const scoreA = (a.is_exclusive ? 4 : 0) + (a.is_featured ? 2 : 0);
            const scoreB = (b.is_exclusive ? 4 : 0) + (b.is_featured ? 2 : 0);
            if (scoreB !== scoreA) return scoreB - scoreA;
            return (b.likes || 0) - (a.likes || 0);
          });

        setStores(storesList);
        setVouchers(vouchersList);
      } catch (err) {
        console.error("Firebase special offers error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSpecialOffers();
  }, []);

  // Map shop_slug -> store object (for displaying brand logos on offer cards)
  const storeLookup = useMemo(() => {
    const map = {};
    stores.forEach((s) => {
      if (s.slug) map[s.slug.toLowerCase()] = s;
    });
    return map;
  }, [stores]);

  // Filtered Offer Cards
  const filteredOffers = useMemo(() => {
    return vouchers.filter((v) => {
      if (activeTab === "exclusive") return v.is_exclusive || v.is_featured;
      if (activeTab === "code") return v.type === "code";
      if (activeTab === "deal") return v.type === "deal";
      return true;
    });
  }, [vouchers, activeTab]);

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, "newsletter_subscribers"), {
        email: email.trim().toLowerCase(),
        source: "sonder-angebote",
        created_at: serverTimestamp(),
      });
      setSubscribed(true);
      setEmail("");
    } catch (err) {
      console.error("Newsletter error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] pb-20">
      {/* 1. CENTERED SPECIAL OFFERS HERO BANNER (With Live Flash Countdown) */}
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#13335c] to-[#081628] text-white relative overflow-hidden border-b border-white/10">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#ff6b00]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-11 sm:py-14 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-widest text-orange-300 mb-3">
            <Icons.Flame className="w-3.5 h-3.5 text-[#ff6b00]" />
            <span>Bis zu 70 % Rabatt sichern</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Sonder <span className="text-[#ff6b00]">Angebote</span> & Blitz-Deals
          </h1>

          <p className="text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto mt-3 leading-relaxed">
            Exklusive Aktionscodes, zeitlich begrenzte Saison-Rabatte und geprüfte Top-Deals ausgewählter Partner-Shops in Deutschland.
          </p>

          {/* Live Daily Flash Deal Countdown */}
          <div className="mt-6 inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200">
              <Icons.Clock className="w-4 h-4 text-[#ff6b00]" />
              <span>Tages-Deals enden in:</span>
            </span>
            <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-black">
              <span className="bg-[#ff6b00] text-white px-2 py-1 rounded-lg">{timeLeft.h}h</span>
              <span className="text-slate-400">:</span>
              <span className="bg-[#ff6b00] text-white px-2 py-1 rounded-lg">{timeLeft.m}m</span>
              <span className="text-slate-400">:</span>
              <span className="bg-[#ff6b00] text-white px-2 py-1 rounded-lg">{timeLeft.s}s</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOP FEATURED STORES ROW (Square Logo Cards like Reference) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
              Exklusive Partner
            </span>
            <h2 className="text-lg sm:text-2xl font-black tracking-tight mt-0.5">
              Top-Shops für aktuelle Sonderangebote
            </h2>
          </div>
          <Link
            href="/gutscheine/geschaeft"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#ff6b00] hover:text-[#0b1f38] transition"
          >
            Alle Shops
            <Icons.ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="w-32 h-36 bg-white rounded-2xl border border-slate-200/70 animate-pulse shrink-0" />
            ))}
          </div>
        ) : stores.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs font-semibold text-slate-500">
            Noch keine Partner-Shops in Firebase angelegt.
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3.5 sm:gap-4">
            {stores.slice(0, 8).map((store) => (
              <Link
                key={store.id}
                href={`/gutscheine/${store.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-full aspect-square max-w-[116px] bg-white rounded-2xl border border-slate-200/90 shadow-xs group-hover:shadow-xl group-hover:shadow-[#0b1f38]/10 group-hover:border-[#ff6b00] group-hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-3 overflow-hidden">
                  {store.logo_url ? (
                    <img
                      src={store.logo_url}
                      alt={store.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition"
                    />
                  ) : (
                    <span className="text-lg font-black text-[#0b1f38]">
                      {store.name?.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="mt-2 text-xs font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] transition truncate max-w-[116px]">
                  {store.name}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 3. BEST SPECIAL OFFERS & DEALS 2026 GRID (Hot Flame Badge Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
              Täglich geprüft
            </span>
            <h2 className="text-lg sm:text-2xl font-black tracking-tight mt-0.5">
              Beste Sonderangebote & Deals 2026
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: `Alle (${vouchers.length})` },
              { id: "exclusive", label: "Top-Highlights" },
              { id: "code", label: "Gutscheincodes" },
              { id: "deal", label: "Angebote" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeTab === tab.id
                    ? "bg-[#0b1f38] text-white shadow-xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[#ff6b00]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-64 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : filteredOffers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Ticket className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-slate-700">
              Noch keine Sonderangebote für diese Auswahl vorhanden.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredOffers.map((offer) => {
              const matchedStore = storeLookup[(offer.shop_slug || "").toLowerCase()];
              const badgeText =
                offer.discount_value && offer.discount_label
                  ? `${offer.discount_value} ${offer.discount_label}`
                  : offer.discount_value || "Top Angebot";

              return (
                <div
                  key={offer.id}
                  className="group bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between shadow-xs hover:shadow-2xl hover:shadow-[#0b1f38]/12 hover:border-[#ff6b00]/70 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    {/* Top Flame + Discount Pill (Matching Reference Layout) */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="inline-flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-[#0b1f38] text-[#ff6b00] flex items-center justify-center shadow-xs shrink-0">
                          <Icons.Flame className="w-4 h-4" />
                        </span>
                        <span className="bg-orange-50 border border-orange-200/80 text-[#ff6b00] text-[11px] font-black px-2.5 py-1 rounded-lg">
                          {badgeText}
                        </span>
                      </div>

                      {offer.is_exclusive && (
                        <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Exklusiv
                        </span>
                      )}
                    </div>

                    {/* Brand Logo / Name */}
                    <Link
                      href={`/gutscheine/${offer.shop_slug}`}
                      className="inline-flex items-center gap-2.5 mb-3 group/brand"
                    >
                      {matchedStore?.logo_url ? (
                        <img
                          src={matchedStore.logo_url}
                          alt={offer.shop_name}
                          className="h-7 max-w-[96px] object-contain"
                        />
                      ) : (
                        <span className="text-xs font-black uppercase tracking-wider text-slate-500 group-hover/brand:text-[#ff6b00] transition">
                          {offer.shop_name}
                        </span>
                      )}
                    </Link>

                    {/* Offer Title */}
                    <h3 className="text-sm font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] transition leading-snug line-clamp-3">
                      {offer.title}
                    </h3>
                  </div>

                  {/* Bottom Action Button */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setSelectedVoucher(offer);
                        setCopied(false);
                      }}
                      className="w-full bg-slate-100 group-hover:bg-[#ff6b00] text-[#0b1f38] group-hover:text-white font-extrabold text-xs py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-1.5"
                    >
                      <span>
                        {offer.type === "code" ? "Gutscheincode" : "Zum Angebot"}
                      </span>
                      <Icons.ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. EDITORIAL SEO & INFO BLOCK (Matching Reference Section) */}
      <section className="bg-white border-y border-slate-200/80 mt-16 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
            Exklusive Vorteile auf Gutschify
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0b1f38] mt-1">
            Sonderangebote – Bis zu 70 % Rabatt auf Top-Marken
          </h2>

          <div className="mt-5 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed text-left sm:text-center">
            <p>
              Willkommen bei unseren exklusiven{" "}
              <strong className="text-[#0b1f38]">Sonderangeboten</strong> – Ihrer ersten Anlaufstelle für geprüfte Rabattcodes und saisonale Deals in Deutschland. Egal ob Technik, Wohnen, Mode oder Lifestyle: Unsere kuratierten Aktionen sichern Ihnen maximale Ersparnisse bei führenden Online-Shops.
            </p>
            <p>
              Mit <strong className="text-[#0b1f38]">Rabatten von bis zu 70 %</strong> auf ausgewählte Highlights erhalten Sie hochwertige Markenprodukte zu unschlagbaren Preisen. Alle Gutscheincodes und Aktionen werden täglich von unserer Redaktion überprüft.
            </p>
            <p>
              Nutzen Sie unsere <strong className="text-[#0b1f38]">saisonalen Blitz-Deals</strong>, kombinieren Sie kostenlosen Versand mit exklusiven Neukunden-Vorteilen und verpassen Sie keine zeitlich begrenzten Sparaktionen mehr.
            </p>
          </div>
        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS (FAQs) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 mt-16">
        <div className="text-center mb-8">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
            Hilfe & Antworten
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0b1f38] mt-1">
            Häufig gestellte Fragen (FAQs)
          </h2>
        </div>

        <div className="divide-y divide-slate-200 bg-white rounded-3xl border border-slate-200/90 px-6 sm:px-8 shadow-xs">
          {SPECIAL_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <h3 className="font-extrabold text-sm sm:text-base text-[#0b1f38]">
                    {item.q}
                  </h3>
                  <Icons.ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#ff6b00]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-slate-500 mt-2.5 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. SPLIT-IMAGE COMMUNITY NEWSLETTER CARD (Matching Bottom Reference Card) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left Atmospheric Visual Card */}
          <div className="md:col-span-5 relative min-h-[210px] sm:min-h-[240px] bg-[#0b1f38] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80"
              alt="Gutschify Community"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f38]/95 via-[#0b1f38]/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-black text-base sm:text-lg leading-snug">
                Werde Teil der Community.
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                Exklusive Deals, Gutscheine & Spartipps
              </p>
            </div>
          </div>

          {/* Right Newsletter Form */}
          <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
              Newsletter
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Die neuesten Gutscheine & exklusive Sonderangebote direkt per E-Mail.
            </p>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-bold px-4 py-3 rounded-xl">
                <Icons.CheckCircle className="w-4 h-4 shrink-0" />
                <span>Vielen Dank! Du erhältst ab sofort unsere besten Sonderangebote.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Deine E-Mail-Adresse"
                  className="flex-1 bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0b1f38] placeholder:text-slate-400 outline-none focus:border-[#ff6b00] transition"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md shadow-orange-500/20 transition shrink-0 disabled:opacity-50"
                >
                  {submitting ? "Sendet..." : "Abonnieren"}
                </button>
              </form>
            )}

            <p className="text-[11px] text-slate-400 mt-2.5">
              Jederzeit kostenlos abbestellbar.{" "}
              <Link href="/datenschutz" className="underline hover:text-[#0b1f38]">
                Datenschutz
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 7. CODE REVEAL MODAL */}
      {selectedVoucher && (
        <div
          onClick={() => setSelectedVoucher(null)}
          className="fixed inset-0 z-50 bg-[#0b1f38]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative text-center"
          >
            <button
              onClick={() => setSelectedVoucher(null)}
              aria-label="Schließen"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
            >
              <Icons.Close className="w-4 h-4" />
            </button>

            <span className="inline-block bg-orange-100 text-[#ff6b00] text-xs font-black uppercase px-3 py-1 rounded-full">
              {selectedVoucher.shop_name} • {selectedVoucher.discount_value}
            </span>

            <h3 className="text-lg font-black text-[#0b1f38] mt-3 leading-snug">
              {selectedVoucher.title}
            </h3>

            {selectedVoucher.type === "code" && selectedVoucher.code ? (
              <div className="mt-5 bg-slate-50 border-2 border-dashed border-[#ff6b00] rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Dein Gutscheincode
                </p>
                <p className="font-mono text-2xl font-black tracking-widest text-[#0b1f38]">
                  {selectedVoucher.code}
                </p>
                <button
                  onClick={() => handleCopyCode(selectedVoucher.code)}
                  className="mt-3 w-full bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-bold text-sm py-2.5 rounded-xl inline-flex items-center justify-center gap-2 transition"
                >
                  {copied ? (
                    <>
                      <Icons.CheckCircle className="w-4 h-4" />
                      <span>Code kopiert!</span>
                    </>
                  ) : (
                    <>
                      <Icons.Copy className="w-4 h-4" />
                      <span>Code kopieren</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-5 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs font-bold text-emerald-700 inline-flex items-center justify-center gap-2 w-full">
                <Icons.CheckCircle className="w-4 h-4 shrink-0" />
                <span>Kein Code erforderlich – Rabatt wird direkt im Shop aktiviert.</span>
              </div>
            )}

            <a
              href={selectedVoucher.affiliate_url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-sm py-3.5 rounded-xl shadow-lg shadow-orange-500/25 inline-flex items-center justify-center gap-2 transition"
            >
              <span>Weiter zu {selectedVoucher.shop_name}</span>
              <Icons.ExternalLink className="w-4 h-4" />
            </a>

            {selectedVoucher.details && (
              <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
                {selectedVoucher.details}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}