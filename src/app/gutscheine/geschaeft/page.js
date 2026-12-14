"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const normalizeAffiliateHref = (url) => {
  const clean = (url || "").trim();
  if (!clean) return "";
  if (/^https?:\/\//i.test(clean)) return clean;
  return `https://${clean}`;
};

// Crisp Inline SVG Icons (Zero Emojis)
const Icons = {
  Store: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  Ticket: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
  Star: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  Grid: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  ),
  List: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  ExternalLink: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

export default function AllStoresPage() {
  const router = useRouter();
  const [stores, setStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [storeStats, setStoreStats] = useState({});
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLetter, setSelectedLetter] = useState("ALL");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    const fetchDirectoryData = async () => {
      setLoading(true);
      try {
        const [storeSnap, catSnap, voucherSnap] = await Promise.all([
          getDocs(collection(db, "voucher_stores")),
          getDocs(collection(db, "voucher_categories")),
          getDocs(collection(db, "vouchers")),
        ]);

        const storesList = storeSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""));

        const catsList = catSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""));

        const stats = {};
        voucherSnap.docs.forEach((d) => {
          const v = d.data();
          const slug = (v.shop_slug || "").toLowerCase();
          if (!slug) return;

          if (!stats[slug]) {
            stats[slug] = { count: 0, bestDiscount: "", bestNum: -1, hasExclusive: false };
          }
          stats[slug].count += 1;
          if (v.is_exclusive) stats[slug].hasExclusive = true;

          const numeric = parseFloat((v.discount_value || "").replace(/[^0-9.]/g, "")) || 0;
          if (numeric > stats[slug].bestNum && v.discount_value) {
            stats[slug].bestNum = numeric;
            stats[slug].bestDiscount = v.discount_value;
          }
        });

        setStores(storesList);
        setCategories(catsList);
        setStoreStats(stats);
      } catch (err) {
        console.error("Firebase directory load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDirectoryData();
  }, []);

  const categoryMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.slug] = c.name;
    });
    return map;
  }, [categories]);

  const activeLetters = useMemo(() => {
    const set = new Set();
    stores.forEach((s) => {
      const first = (s.name || "").trim().charAt(0).toUpperCase();
      if (first) set.add(first);
    });
    return set;
  }, [stores]);

  const spotlightStores = useMemo(() => {
    return [...stores]
      .sort((a, b) => {
        const countA = storeStats[(a.slug || "").toLowerCase()]?.count || 0;
        const countB = storeStats[(b.slug || "").toLowerCase()]?.count || 0;
        return countB - countA;
      })
      .slice(0, 3);
  }, [stores, storeStats]);

  const filteredStores = useMemo(() => {
    const list = stores.filter((store) => {
      const name = (store.name || "").trim();
      const matchesSearch =
        !searchQuery.trim() ||
        name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (store.description || "").toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || store.category_slug === selectedCategory;

      const matchesLetter =
        selectedLetter === "ALL" || name.toUpperCase().startsWith(selectedLetter);

      return matchesSearch && matchesCategory && matchesLetter;
    });

    return list.sort((a, b) => {
      if (sortBy === "popular") {
        const cA = storeStats[(a.slug || "").toLowerCase()]?.count || 0;
        const cB = storeStats[(b.slug || "").toLowerCase()]?.count || 0;
        if (cB !== cA) return cB - cA;
      }
      if (sortBy === "rating") {
        return (b.rating || 0) - (a.rating || 0);
      }
      return (a.name || "").localeCompare(b.name || "");
    });
  }, [stores, searchQuery, selectedCategory, selectedLetter, sortBy, storeStats]);

  const groupedByLetter = useMemo(() => {
    const groups = {};
    filteredStores.forEach((s) => {
      const letter = (s.name || "#").trim().charAt(0).toUpperCase();
      const key = /[A-Z]/.test(letter) ? letter : "#";
      if (!groups[key]) groups[key] = [];
      groups[key].push(s);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredStores]);

  const totalActiveVouchers = useMemo(
    () => Object.values(storeStats).reduce((sum, item) => sum + item.count, 0),
    [storeStats]
  );

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] pb-20">
      {/* 1. ARCHITECTURAL DARK-NAVY HERO HEADER */}
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#112c4e] to-[#081628] text-white relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#ff6b00]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-24 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-orange-300 mb-4">
                <Icons.Store className="w-3.5 h-3.5" />
                <span>Verifiziertes Marken-Verzeichnis</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Alle Geschäfte mit{" "}
                <span className="text-[#ff6b00]">Gutscheinen</span>
              </h1>

              <p className="text-xs sm:text-sm lg:text-base text-slate-300 mt-3 max-w-xl leading-relaxed">
                Entdecken Sie alle geprüften Partner-Marken, filtern Sie nach Kategorie oder Buchstabe und sichern Sie sich den höchsten Rabatt.
              </p>

              <div className="mt-6 max-w-lg relative">
                <Icons.Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Marke oder Shop suchen (z.B. Allpowers)..."
                  className="w-full bg-white text-[#0b1f38] placeholder:text-slate-400 text-sm font-medium pl-11 pr-10 py-3.5 rounded-2xl shadow-xl outline-none focus:ring-2 focus:ring-[#ff6b00] transition"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    aria-label="Suche löschen"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0b1f38] p-1.5"
                  >
                    <Icons.Close className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Partner-Shops
                </span>
                <p className="text-3xl sm:text-4xl font-black text-white mt-1">
                  {loading ? "—" : stores.length}
                </p>
                <span className="text-[11px] text-emerald-300 font-semibold mt-1 block">
                  Aktiv & verifiziert
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Aktive Codes
                </span>
                <p className="text-3xl sm:text-4xl font-black text-[#ff6b00] mt-1">
                  {loading ? "—" : totalActiveVouchers}
                </p>
                <span className="text-[11px] text-slate-300 font-semibold mt-1 block">
                  Täglich aktualisiert
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOP SPOTLIGHT SHOPS */}
      {!loading && spotlightStores.length > 0 && !searchQuery && selectedLetter === "ALL" && selectedCategory === "all" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {spotlightStores.map((store, idx) => {
              const stat = storeStats[(store.slug || "").toLowerCase()] || { count: 0, bestDiscount: "" };
              const affiliateHref = normalizeAffiliateHref(store.affiliate_url);

              return (
                <div
                  key={store.id}
                  onClick={() => router.push(`/gutscheine/${store.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      router.push(`/gutscheine/${store.slug}`);
                    }
                  }}
                  className="group cursor-pointer bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-lg shadow-[#0b1f38]/10 hover:border-[#ff6b00] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition">
                    {store.logo_url ? (
                      <img src={store.logo_url} alt={store.name} className="w-full h-full object-contain p-2" />
                    ) : (
                      <span className="text-lg font-black text-[#0b1f38]">
                        {store.name?.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#ff6b00] bg-orange-50 px-2 py-0.5 rounded-full">
                        Top #{idx + 1}
                      </span>
                      {stat.bestDiscount && (
                        <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Bis {stat.bestDiscount}
                        </span>
                      )}
                      {affiliateHref && (
                        <a
                          href={affiliateHref}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[10px] font-black text-[#0b1f38] hover:text-white bg-amber-100 hover:bg-[#ff6b00] px-2 py-0.5 rounded-full transition"
                        >
                          <span>Affiliate-Link</span>
                          <Icons.ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                    <h2 className="font-black text-base text-[#0b1f38] group-hover:text-[#ff6b00] transition truncate mt-1">
                      {store.name}
                    </h2>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">
                      {stat.count} {stat.count === 1 ? "Gutschein aktiv" : "Gutscheine aktiv"}
                    </p>
                  </div>

                  <Icons.ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#ff6b00] group-hover:translate-x-1 transition shrink-0" />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. SMART CONTROL BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 space-y-3">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-3 sm:p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                selectedCategory === "all"
                  ? "bg-[#0b1f38] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Alle Kategorien
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                  selectedCategory === cat.slug
                    ? "bg-[#ff6b00] text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sortieren"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-[#0b1f38] outline-none focus:border-[#ff6b00]"
            >
              <option value="popular">Meiste Gutscheine</option>
              <option value="az">Name (A–Z)</option>
              <option value="rating">Beste Bewertung</option>
            </select>

            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setViewMode("grid")}
                title="Karten-Ansicht"
                className={`p-1.5 rounded-lg transition ${
                  viewMode === "grid"
                    ? "bg-white text-[#ff6b00] shadow-xs"
                    : "text-slate-500 hover:text-[#0b1f38]"
                }`}
              >
                <Icons.Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("index")}
                title="A–Z Verzeichnis"
                className={`p-1.5 rounded-lg transition ${
                  viewMode === "index"
                    ? "bg-white text-[#ff6b00] shadow-xs"
                    : "text-slate-500 hover:text-[#0b1f38]"
                }`}
              >
                <Icons.List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Smart A-Z Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-2.5 flex items-center gap-1 overflow-x-auto shadow-xs">
          <button
            onClick={() => setSelectedLetter("ALL")}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition shrink-0 ${
              selectedLetter === "ALL"
                ? "bg-[#ff6b00] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Alle
          </button>
          {ALPHABET.map((letter) => {
            const hasStores = activeLetters.has(letter);
            return (
              <button
                key={letter}
                disabled={!hasStores}
                onClick={() => setSelectedLetter(letter)}
                className={`w-8 h-8 rounded-xl text-xs font-bold transition shrink-0 flex items-center justify-center ${
                  selectedLetter === letter
                    ? "bg-[#0b1f38] text-white"
                    : hasStores
                    ? "text-[#0b1f38] hover:bg-orange-50 hover:text-[#ff6b00]"
                    : "text-slate-300 cursor-not-allowed"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. RESULTS AREA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-bold text-slate-500">
            {loading
              ? "Geschäfte werden geladen..."
              : `${filteredStores.length} ${
                  filteredStores.length === 1 ? "Geschäft" : "Geschäfte"
                } gefunden`}
          </p>
          {(searchQuery || selectedLetter !== "ALL" || selectedCategory !== "all") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedLetter("ALL");
                setSelectedCategory("all");
              }}
              className="text-xs font-bold text-[#ff6b00] hover:underline"
            >
              Alle Filter zurücksetzen
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="h-56 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : filteredStores.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Store className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-700">
              {stores.length === 0
                ? "Noch keine Geschäfte in Firebase angelegt."
                : "Kein passendes Geschäft für diese Auswahl gefunden."}
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredStores.map((store) => {
              const stat = storeStats[(store.slug || "").toLowerCase()] || {
                count: 0,
                bestDiscount: "",
                hasExclusive: false,
              };
              const catName = categoryMap[store.category_slug];
              const affiliateHref = normalizeAffiliateHref(store.affiliate_url);

              return (
                <div
                  key={store.id}
                  onClick={() => router.push(`/gutscheine/${store.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      router.push(`/gutscheine/${store.slug}`);
                    }
                  }}
                  className="group cursor-pointer relative bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col items-center text-center shadow-xs hover:shadow-2xl hover:shadow-[#0b1f38]/12 hover:border-[#ff6b00]/70 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                >
                  <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#ff6b00] to-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  {/* Top Badges & Affiliate Link Row (Above Logo/Title) */}
                  <div className="w-full flex items-center justify-between gap-1.5 mb-3 min-h-[24px]">
                    {affiliateHref ? (
                      <a
                        href={affiliateHref}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 bg-[#ff6b00] hover:bg-[#e66000] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-xs transition"
                      >
                        <span>Affiliate-Link</span>
                        <Icons.ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ) : (
                      <span />
                    )}

                    {stat.bestDiscount && (
                      <span className="bg-[#0b1f38] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full">
                        Bis {stat.bestDiscount}
                      </span>
                    )}
                  </div>

                  {/* Circular Brand Logo */}
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-100 group-hover:border-[#ff6b00]/50 shadow-sm flex items-center justify-center overflow-hidden mb-4 group-hover:scale-105 transition-all duration-300">
                    {store.logo_url ? (
                      <img
                        src={store.logo_url}
                        alt={store.name}
                        className="w-full h-full object-contain p-3"
                      />
                    ) : (
                      <span className="text-xl font-black text-[#0b1f38]">
                        {store.name?.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <h2 className="font-black text-base text-[#0b1f38] group-hover:text-[#ff6b00] transition truncate w-full">
                    {store.name}
                  </h2>

                  {catName && (
                    <span className="text-[11px] font-semibold text-slate-400 mt-0.5 truncate max-w-full">
                      {catName}
                    </span>
                  )}

                  <div className="w-full mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-[#ff6b00]">
                      <Icons.Ticket className="w-4 h-4" />
                      {stat.count} {stat.count === 1 ? "Code" : "Codes"}
                    </span>

                    <span className="inline-flex items-center gap-1 font-bold text-slate-500">
                      <Icons.Star className="w-3.5 h-3.5 text-amber-400" />
                      {store.rating || 4.8}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* MAGAZINE-STYLE A-Z INDEX VIEW */
          <div className="space-y-6">
            {groupedByLetter.map(([letter, groupStores]) => (
              <div
                key={letter}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs"
              >
                <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-100">
                  <span className="w-10 h-10 rounded-xl bg-[#0b1f38] text-[#ff6b00] font-black text-lg flex items-center justify-center">
                    {letter}
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {groupStores.length} {groupStores.length === 1 ? "Shop" : "Shops"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {groupStores.map((store) => {
                    const stat = storeStats[(store.slug || "").toLowerCase()] || { count: 0, bestDiscount: "" };
                    const affiliateHref = normalizeAffiliateHref(store.affiliate_url);

                    return (
                      <div
                        key={store.id}
                        onClick={() => router.push(`/gutscheine/${store.slug}`)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            router.push(`/gutscheine/${store.slug}`);
                          }
                        }}
                        className="group cursor-pointer flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 hover:border-[#ff6b00]/60 hover:bg-orange-50/40 transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                            {store.logo_url ? (
                              <img src={store.logo_url} alt={store.name} className="w-full h-full object-contain p-1.5" />
                            ) : (
                              <span className="text-xs font-black text-[#0b1f38]">
                                {store.name?.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-extrabold text-sm text-[#0b1f38] group-hover:text-[#ff6b00] truncate">
                                {store.name}
                              </p>
                              {affiliateHref && (
                                <a
                                  href={affiliateHref}
                                  target="_blank"
                                  rel="noopener noreferrer sponsored"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-0.5 text-[10px] font-black text-[#ff6b00] hover:underline shrink-0"
                                >
                                  <span>Link</span>
                                  <Icons.ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 font-semibold">
                              {stat.count} {stat.count === 1 ? "Gutschein" : "Gutscheine"}
                              {stat.bestDiscount ? ` • Bis ${stat.bestDiscount}` : ""}
                            </p>
                          </div>
                        </div>
                        <Icons.ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#ff6b00] shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}