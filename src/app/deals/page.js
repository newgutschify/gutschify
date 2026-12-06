"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const FALLBACK_DEALS = [
  {
    id: "d1",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Kopfhörer – Schwarz",
    brand: "Sony",
    shop: "MediaMarkt",
    category: "Elektronik",
    price: 279.0,
    old_price: 419.0,
    discount_badge: "33",
    temperature: 482,
    posted_ago: "vor 1 Std.",
    tag: "Blitzangebot",
    free_shipping: true,
    code: null,
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d2",
    title: "Allpowers R600 Tragbare Powerstation 600W LiFePO4 + Solar-Ready",
    brand: "Allpowers",
    shop: "Allpowers.de",
    category: "Elektronik",
    price: 239.0,
    old_price: 399.0,
    discount_badge: "40",
    temperature: 395,
    posted_ago: "vor 2 Std.",
    tag: "Bestpreis",
    free_shipping: true,
    code: "ALLPOWERS10",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d3",
    title: "Nike Air Max 90 Essential Herren Sneaker – Verschiedene Größen",
    brand: "Nike",
    shop: "Zalando",
    category: "Fashion",
    price: 64.99,
    old_price: 129.99,
    discount_badge: "50",
    temperature: 341,
    posted_ago: "vor 3 Std.",
    tag: "Top Deal",
    free_shipping: true,
    code: "GUTSCHIFY20",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d4",
    title: "Dyson V11 Absolute Akku-Staubsauger inkl. LCD-Display & Zubehör",
    brand: "Dyson",
    shop: "OTTO",
    category: "Home & Garden",
    price: 249.0,
    old_price: 449.0,
    discount_badge: "45",
    temperature: 289,
    posted_ago: "vor 4 Std.",
    tag: "Preistipp",
    free_shipping: true,
    code: null,
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d5",
    title: "DeLonghi Magnifica S Kaffeevollautomat mit Milchaufschäumer",
    brand: "DeLonghi",
    shop: "Amazon.de",
    category: "Home & Garden",
    price: 299.0,
    old_price: 499.0,
    discount_badge: "40",
    temperature: 264,
    posted_ago: "vor 5 Std.",
    tag: "Bestpreis",
    free_shipping: true,
    code: null,
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d6",
    title: "Samsung Crystal UHD 4K Smart TV 55 Zoll (138 cm) HDR10+",
    brand: "Samsung",
    shop: "MediaMarkt",
    category: "Elektronik",
    price: 489.0,
    old_price: 699.0,
    discount_badge: "30",
    temperature: 218,
    posted_ago: "vor 6 Std.",
    tag: "Blitzangebot",
    free_shipping: true,
    code: "TECH15",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d7",
    title: "Philips Airfryer XXL Heißluftfritteuse 7,2L Rapid Air Technologie",
    brand: "Philips",
    shop: "Amazon.de",
    category: "Home & Garden",
    price: 96.99,
    old_price: 149.99,
    discount_badge: "35",
    temperature: 194,
    posted_ago: "Heute",
    tag: "Top Deal",
    free_shipping: true,
    code: null,
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "d8",
    title: "Zalando Essentials Übergangsjacke Herren – Wind- & Wasserabweisend",
    brand: "Zalando",
    shop: "Zalando",
    category: "Fashion",
    price: 59.99,
    old_price: 119.99,
    discount_badge: "50",
    temperature: 152,
    posted_ago: "Heute",
    tag: "Sale",
    free_shipping: false,
    code: null,
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  },
];

function DealsContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [deals, setDeals] = useState(FALLBACK_DEALS);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [activeTab, setActiveTab] = useState("hot"); // hot | newest | discount | under100
  const [copiedId, setCopiedId] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [timeLeft, setTimeLeft] = useState("08:42:19");

  // Sync URL search param if user searches from Header
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  // Live countdown until midnight
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(0, end - now);
      const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      setTimeLeft(`${h}:${m}:${s}`);
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch live deals from Supabase + Wishlist from LocalStorage
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && data && data.length > 0) {
          const normalized = data.map((item) => ({
            ...item,
            shop: item.brand || "Partner-Shop",
            temperature: 250,
            posted_ago: "Neu",
            tag: "Top Deal",
            free_shipping: true,
          }));
          setDeals([...normalized, ...FALLBACK_DEALS]);
        }
      } catch {
        // fallback already set
      }
    };
    fetchDeals();

    try {
      const saved = JSON.parse(localStorage.getItem("gutschify_wishlist") || "[]");
      setWishlist(saved);
    } catch {
      setWishlist([]);
    }
  }, []);

  const categories = useMemo(() => {
    const unique = [...new Set(deals.map((d) => d.category).filter(Boolean))];
    return ["Alle", ...unique];
  }, [deals]);

  const filteredDeals = useMemo(() => {
    return deals
      .filter((d) => {
        const matchesSearch =
          !searchTerm.trim() ||
          d.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.shop?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.category?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
          activeCategory === "Alle" || d.category === activeCategory;

        const matchesTab =
          activeTab !== "under100" || (Number(d.price) || 0) <= 100;

        return matchesSearch && matchesCategory && matchesTab;
      })
      .sort((a, b) => {
        if (activeTab === "discount") {
          const dA = Number(String(a.discount_badge || "0").replace(/[^0-9]/g, "")) || 0;
          const dB = Number(String(b.discount_badge || "0").replace(/[^0-9]/g, "")) || 0;
          return dB - dA;
        }
        if (activeTab === "newest") {
          return String(b.id).localeCompare(String(a.id));
        }
        return (b.temperature || 0) - (a.temperature || 0);
      });
  }, [deals, searchTerm, activeCategory, activeTab]);

  const handleVote = (id, delta) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id || d.voted === delta) return d;
        const change = d.voted ? delta * 2 : delta;
        return { ...d, temperature: (d.temperature || 100) + change, voted: delta };
      })
    );
  };

  const toggleWishlist = (deal) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === deal.id);
      const updated = exists
        ? prev.filter((w) => w.id !== deal.id)
        : [...prev, deal];
      localStorage.setItem("gutschify_wishlist", JSON.stringify(updated));
      return updated;
    });
  };

  const handleCopyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatEuro = (val) => {
    const num = Number(val);
    if (isNaN(num)) return "0,00 €";
    return num.toFixed(2).replace(".", ",") + " €";
  };

  return (
    <div className="bg-[#f4f6f9] min-h-screen font-sans text-[#0b1f38] pb-20">
      
      {/* 1. TOP FLASH DEALS HEADER */}
      <section className="bg-gradient-to-r from-[#0b1f38] via-[#102c4e] to-[#0b1f38] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <nav className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <Link href="/" className="hover:text-[#ff6b00] transition">Startseite</Link>
                <span>/</span>
                <span className="text-white font-bold">Deals</span>
              </nav>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                  Top Deals & Schnäppchen
                </h1>
                <span className="inline-flex items-center gap-1.5 bg-[#ff6b00]/20 border border-[#ff6b00]/40 text-orange-300 text-xs font-extrabold px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse"></span>
                  Live Angebote
                </span>
              </div>
              <p className="text-sm text-slate-300">
                Handverlesene Tiefpreise, Blitzangebote und echte Preisfehler – täglich von unserer Redaktion geprüft.
              </p>
            </div>

            {/* Live Countdown Box */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-5 py-4 flex items-center gap-4 shrink-0 self-start lg:self-auto">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00] flex items-center justify-center shrink-0 shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-slate-300">
                  Deals des Tages enden in
                </p>
                <p className="text-xl sm:text-2xl font-mono font-black tracking-widest text-white">
                  {timeLeft}
                </p>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition ${
                  activeCategory === cat
                    ? "bg-[#ff6b00] text-white shadow-sm"
                    : "bg-white/10 hover:bg-white/20 text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR & DEALS FEED */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-7 space-y-6">
        
        {/* Toolbar: Tabs + Inline Search */}
        <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "hot", label: "Heißeste Deals" },
              { id: "discount", label: "Höchster Rabatt (%)" },
              { id: "under100", label: "Unter 100 €" },
              { id: "newest", label: "Neueste" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                  activeTab === tab.id
                    ? "bg-[#0b1f38] text-white"
                    : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-[#ff6b00]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Deals durchsuchen..."
              className="w-full pl-9 pr-8 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg outline-none focus:bg-white focus:border-[#ff6b00]"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0b1f38] text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Active Search Info */}
        {searchTerm.trim() && (
          <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5 text-xs">
            <span>
              Suchergebnisse für <strong className="text-[#0b1f38]">„{searchTerm}“</strong> ({filteredDeals.length} Deals)
            </span>
            <button
              onClick={() => setSearchTerm("")}
              className="font-bold text-[#ff6b00] hover:underline"
            >
              Suche löschen
            </button>
          </div>
        )}

        {/* Deals Grid */}
        {filteredDeals.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
            <p className="text-base font-extrabold text-[#0b1f38]">Keine passenden Deals gefunden</p>
            <p className="text-xs text-slate-500">Versuche eine andere Kategorie oder setze die Suche zurück.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("Alle");
                setActiveTab("hot");
              }}
              className="bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition"
            >
              Alle Deals anzeigen
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredDeals.map((deal) => {
              const isSaved = wishlist.some((w) => w.id === deal.id);
              const discountClean = String(deal.discount_badge || "").replace(/[^0-9]/g, "");
              const savings =
                deal.old_price && Number(deal.old_price) > Number(deal.price)
                  ? Number(deal.old_price) - Number(deal.price)
                  : 0;

              return (
                <article
                  key={deal.id}
                  className="bg-white rounded-xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group"
                >
                  {/* Image Box */}
                  <div className="relative h-44 bg-[#f8fafc] border-b border-slate-100 p-3 flex items-center justify-center overflow-hidden">
                    <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
                      {discountClean && (
                        <span className="bg-[#ff6b00] text-white text-[11px] font-black px-2 py-0.5 rounded shadow-xs w-fit">
                          -{discountClean}%
                        </span>
                      )}
                      {deal.tag && (
                        <span className="bg-[#0b1f38] text-white text-[10px] font-bold px-2 py-0.5 rounded w-fit">
                          {deal.tag}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleWishlist(deal)}
                      aria-label="Merken"
                      className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full border flex items-center justify-center transition ${
                        isSaved
                          ? "bg-[#ff6b00] border-[#ff6b00] text-white"
                          : "bg-white border-slate-200 text-slate-400 hover:text-[#ff6b00]"
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill={isSaved ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>

                    <img
                      src={deal.image_url}
                      alt={deal.title}
                      className="w-full h-full object-cover rounded-lg group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Temperature + Posted Time */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="inline-flex items-center border border-slate-200 rounded-md overflow-hidden bg-slate-50 text-[11px] font-black">
                          <button
                            onClick={() => handleVote(deal.id, -1)}
                            className="px-1.5 py-0.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition"
                            aria-label="Kalt"
                          >
                            −
                          </button>
                          <span className="px-2 py-0.5 text-[#ff6b00] bg-white border-x border-slate-200">
                            {deal.temperature || 180}°
                          </span>
                          <button
                            onClick={() => handleVote(deal.id, 1)}
                            className="px-1.5 py-0.5 text-slate-400 hover:bg-orange-50 hover:text-[#ff6b00] transition"
                            aria-label="Heiß"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {deal.posted_ago || "Heute"}
                        </span>
                      </div>

                      {/* Shop */}
                      <p className="text-[11px] text-slate-400 font-semibold mb-1">
                        bei <strong className="text-[#134678]">{deal.shop || deal.brand}</strong>
                      </p>

                      {/* Title */}
                      <h3 className="font-bold text-sm text-[#0b1f38] line-clamp-2 leading-snug">
                        {deal.title}
                      </h3>

                      {/* Optional Promo Code Pill */}
                      {deal.code && (
                        <button
                          onClick={() => handleCopyCode(deal.id, deal.code)}
                          className="mt-2.5 w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border border-dashed border-[#ff6b00]/60 bg-orange-50/60 text-[11px] font-mono font-bold text-[#0b1f38] hover:bg-orange-50 transition"
                        >
                          <span>Code: {deal.code}</span>
                          <span className="text-[#ff6b00] font-sans">
                            {copiedId === deal.id ? "Kopiert ✓" : "Kopieren"}
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Price & CTA */}
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-[#0b1f38] leading-none">
                            {formatEuro(deal.price)}
                          </span>
                          {deal.old_price && (
                            <span className="text-xs text-slate-400 line-through">
                              {formatEuro(deal.old_price)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-1 text-[11px]">
                          {savings > 0 ? (
                            <span className="font-bold text-emerald-600">
                              Ersparnis: {formatEuro(savings)}
                            </span>
                          ) : (
                            <span></span>
                          )}
                          {deal.free_shipping !== false && (
                            <span className="text-slate-400 font-medium">Gratis Versand</span>
                          )}
                        </div>
                      </div>

                      <a
                        href={deal.affiliate_url || "#"}
                        target={deal.affiliate_url && deal.affiliate_url !== "#" ? "_blank" : "_self"}
                        rel="noopener noreferrer"
                        className="block w-full text-center bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold py-2.5 rounded-lg transition shadow-2xs"
                      >
                        Zum Deal →
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function DealsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f4f6f9]" />}>
      <DealsContent />
    </Suspense>
  );
}