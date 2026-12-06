"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

const MAGAZINE_FAQS = [
  {
    q: "Welche Themen werden im Gutschify-Magazin behandelt?",
    a: "Unser Magazin bietet Ihnen exklusive Spartipps, detaillierte Kaufberater, Saison-Trends sowie unabhängige Vergleiche rund um Elektronik, Wohnen, Mode und Online-Shopping.",
  },
  {
    q: "Wie oft erscheinen neue Magazin-Beiträge?",
    a: "Unsere Redaktion veröffentlicht regelmäßig neue Ratgeber, Deal-Analysen und Trend-Artikel, damit Sie bei jedem Einkauf bestens informiert sind.",
  },
  {
    q: "Gibt es zu den vorgestellten Marken auch passende Gutscheine?",
    a: "Ja! Viele unserer Ratgeber sind direkt mit den aktuell geprüften Rabattcodes und Partner-Shops auf Gutschify verknüpft, sodass Sie sofort zusätzlich sparen können.",
  },
  {
    q: "Ist die Nutzung des Magazins kostenlos?",
    a: "Alle Artikel, Einkaufsführer und Spartipps im Gutschify-Magazin sind zu 100 % kostenlos und ohne Anmeldung lesbar.",
  },
];

// Crisp Inline SVG Icons (Zero Emojis)
const Icons = {
  BookOpen: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  Clock: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Calendar: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  Sparkles: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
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
  Ticket: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
};

export default function MagazinePage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activeArticle, setActiveArticle] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // 100% Live Firebase Firestore Fetch
  useEffect(() => {
    const fetchMagazines = async () => {
      setLoading(true);
      try {
        const snap = await getDocs(collection(db, "voucher_magazines"));
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => {
            const timeA = a.created_at?.seconds || 0;
            const timeB = b.created_at?.seconds || 0;
            return timeB - timeA;
          });
        setArticles(list);
      } catch (err) {
        console.error("Firebase magazine load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMagazines();
  }, []);

  // Extract unique categories from Firebase articles
  const categories = useMemo(() => {
    const set = new Set();
    articles.forEach((a) => {
      if (a.category?.trim()) set.add(a.category.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [articles]);

  // Featured Lead Story (only shown when no active search/filter)
  const featuredArticle = useMemo(() => {
    if (articles.length === 0) return null;
    return articles.find((a) => a.is_featured) || articles[0];
  }, [articles]);

  // Filtered Articles
  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      const matchesCat =
        selectedCategory === "ALL" || (a.category || "").trim() === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (a.title || "").toLowerCase().includes(q) ||
        (a.subtitle || "").toLowerCase().includes(q) ||
        (a.category || "").toLowerCase().includes(q) ||
        (a.content || "").toLowerCase().includes(q);

      return matchesCat && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  // Group filtered articles by category (Editorial Section Layout)
  const groupedSections = useMemo(() => {
    const groups = {};
    filteredArticles.forEach((article) => {
      const cat = article.category?.trim() || "Allgemein";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(article);
    });
    return Object.entries(groups);
  }, [filteredArticles]);

  const formatDate = (timestamp) => {
    if (!timestamp?.seconds) return "Aktuell";
    return new Date(timestamp.seconds * 1000).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] pb-20">
      {/* 1. EDITORIAL DARK-NAVY HERO HEADER */}
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#112c4e] to-[#081628] text-white relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#ff6b00]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-24 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest text-orange-300 mb-4">
              <Icons.BookOpen className="w-3.5 h-3.5" />
              <span>Gutschify Magazin</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Trends, Ratgeber &{" "}
              <span className="text-[#ff6b00]">Inspiration</span>
            </h1>

            <p className="text-xs sm:text-sm lg:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
              Redaktionelle Beiträge rund um smartes Einkaufen, Technik, Wohnen, Mode und die besten Spartipps für Deutschland.
            </p>

            {/* Search Input */}
            <div className="mt-6 max-w-lg relative">
              <Icons.Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Magazine nach Titel oder Kategorie suchen..."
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
        </div>
      </section>

      {/* 2. CATEGORY FILTER BAR */}
      {!loading && categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-2.5 flex items-center gap-2 overflow-x-auto shadow-xs">
            <button
              onClick={() => setSelectedCategory("ALL")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${
                selectedCategory === "ALL"
                  ? "bg-[#0b1f38] text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Alle Themen ({articles.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                  selectedCategory === cat
                    ? "bg-[#ff6b00] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#0b1f38]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 3. FEATURED LEAD STORY BANNER (Only when no search/filter active) */}
      {!loading && featuredArticle && !searchQuery && selectedCategory === "ALL" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
          <div
            onClick={() => setActiveArticle(featuredArticle)}
            className="group cursor-pointer bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#0b1f38]/12 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Cover Image */}
            <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-[380px] overflow-hidden bg-[#0b1f38]">
              {featuredArticle.cover_image ? (
                <img
                  src={featuredArticle.cover_image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0b1f38] to-[#1a3a63] flex items-center justify-center text-white/20">
                  <Icons.BookOpen className="w-20 h-20" />
                </div>
              )}
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#ff6b00] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
                <Icons.Sparkles className="w-3.5 h-3.5" />
                Titelstory
              </span>
            </div>

            {/* Editorial Copy */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400 mb-3">
                  <span className="text-[#ff6b00] uppercase tracking-wider font-black">
                    {featuredArticle.category || "Magazin"}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Icons.Clock className="w-3.5 h-3.5" />
                    {featuredArticle.read_time || "4 Min. Lesezeit"}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38] group-hover:text-[#ff6b00] transition leading-tight">
                  {featuredArticle.title}
                </h2>

                <p className="text-sm text-slate-500 mt-3 leading-relaxed line-clamp-4">
                  {featuredArticle.subtitle || featuredArticle.content}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Icons.Calendar className="w-3.5 h-3.5" />
                  {formatDate(featuredArticle.created_at)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#ff6b00] group-hover:translate-x-1 transition">
                  Artikel lesen
                  <Icons.ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. CATEGORY-GROUPED EDITORIAL SECTIONS (100% FIREBASE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 space-y-14">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-white rounded-3xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : groupedSections.length === 0 ? (
          <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.BookOpen className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-700">
              {articles.length === 0
                ? "Noch keine Magazin-Beiträge in Firebase veröffentlicht."
                : "Keine passenden Artikel für deine Suche gefunden."}
            </p>
            {articles.length === 0 ? (
              <Link
                href="/admin/gutscheine/magazine"
                className="inline-flex items-center gap-1.5 mt-4 bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
              >
                Ersten Beitrag im Admin erstellen
                <Icons.ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("ALL");
                }}
                className="mt-3 text-xs font-bold text-[#ff6b00] hover:underline"
              >
                Filter zurücksetzen
              </button>
            )}
          </div>
        ) : (
          groupedSections.map(([categoryName, catArticles]) => (
            <div key={categoryName}>
              {/* Section Heading */}
              <div className="flex items-end justify-between gap-4 pb-4 mb-6 border-b border-slate-200/90">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
                    Themenwelt
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0b1f38] mt-0.5">
                    {categoryName}
                  </h2>
                </div>
                <span className="text-xs font-bold text-slate-400">
                  {catArticles.length} {catArticles.length === 1 ? "Beitrag" : "Beiträge"}
                </span>
              </div>

              {/* Editorial Portrait Cards (Inspired by your screenshot, upgraded) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {catArticles.map((article) => (
                  <article
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    className="group cursor-pointer flex flex-col"
                  >
                    {/* Visual Image Card with Dark Glass Overlay */}
                    <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-[#0b1f38] shadow-md group-hover:shadow-2xl group-hover:shadow-[#0b1f38]/15 transition-all duration-300">
                      {article.cover_image ? (
                        <img
                          src={article.cover_image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0b1f38] to-[#1a3a63] flex items-center justify-center text-white/20">
                          <Icons.BookOpen className="w-16 h-16" />
                        </div>
                      )}

                      {/* Top Reading Time Pill */}
                      <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 bg-[#0b1f38]/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/15">
                        <Icons.Clock className="w-3 h-3 text-[#ff6b00]" />
                        {article.read_time || "3 Min."}
                      </span>

                      {/* Bottom Dark Glass Headline Box (Upgraded Editorial Look) */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1f38]/95 via-[#0b1f38]/85 to-transparent p-5 pt-12">
                        <p className="text-white font-extrabold text-base sm:text-lg leading-snug line-clamp-3">
                          {article.cover_headline || article.title}
                        </p>
                      </div>
                    </div>

                    {/* Clean Metadata Below Card */}
                    <div className="pt-3.5 px-1 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-black uppercase tracking-wider text-[#ff6b00]">
                        <span>{article.category || "Magazin"}</span>
                        <span className="text-slate-400 font-semibold normal-case tracking-normal">
                          {formatDate(article.created_at)}
                        </span>
                      </div>

                      <h3 className="font-black text-base text-[#0b1f38] group-hover:text-[#ff6b00] transition mt-1 leading-snug">
                        {article.title}
                      </h3>

                      {article.subtitle && (
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {article.subtitle}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      {/* 5. GUTSCHIFY MAGAZIN – INTERACTIVE FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-20">
        <div className="text-center mb-8">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
            Häufige Fragen
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0b1f38] mt-1">
            Gutschify Magazin – FAQs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
            Alles was Sie über unsere Ratgeber, Spartipps und Partner-Shops wissen müssen.
          </p>
        </div>

        <div className="space-y-3.5">
          {MAGAZINE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[#ff6b00]/60 shadow-md shadow-[#0b1f38]/5"
                    : "border-slate-200/90 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#0b1f38] text-white text-xs font-black flex items-center justify-center shrink-0">
                      F
                    </span>
                    <span className="font-extrabold text-sm sm:text-base text-[#0b1f38]">
                      {faq.q}
                    </span>
                  </div>
                  <Icons.ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#ff6b00]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 flex items-start gap-3.5 border-t border-slate-100/80">
                    <span className="w-7 h-7 rounded-full bg-orange-50 text-[#ff6b00] border border-orange-200 text-xs font-black flex items-center justify-center shrink-0 mt-3.5">
                      A
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-4">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. FULL EDITORIAL ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 bg-[#0b1f38]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveArticle(null)}
              aria-label="Schließen"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#ff6b00] hover:text-white text-[#0b1f38] shadow-md flex items-center justify-center transition"
            >
              <Icons.Close className="w-4 h-4" />
            </button>

            {/* Cover Header */}
            {activeArticle.cover_image && (
              <div className="h-56 sm:h-72 w-full bg-[#0b1f38] overflow-hidden">
                <img
                  src={activeArticle.cover_image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Article Body */}
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400 mb-3">
                <span className="bg-orange-50 text-[#ff6b00] px-3 py-1 rounded-full uppercase tracking-wider font-black">
                  {activeArticle.category || "Magazin"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icons.Clock className="w-3.5 h-3.5" />
                  {activeArticle.read_time || "4 Min. Lesezeit"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icons.Calendar className="w-3.5 h-3.5" />
                  {formatDate(activeArticle.created_at)}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38] leading-tight">
                {activeArticle.title}
              </h2>

              {activeArticle.subtitle && (
                <p className="text-sm sm:text-base font-semibold text-slate-500 mt-3 leading-relaxed">
                  {activeArticle.subtitle}
                </p>
              )}

              <hr className="my-6 border-slate-100" />

              <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line space-y-4">
                {activeArticle.content || "Kein Artikeltext vorhanden."}
              </div>

              {/* Optional Related Shop Voucher CTA */}
              {activeArticle.related_shop_slug && (
                <div className="mt-8 bg-[#f4f6fa] border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-[#ff6b00]">
                      Passender Rabatt
                    </p>
                    <p className="font-extrabold text-sm sm:text-base text-[#0b1f38]">
                      Aktuelle Gutscheincodes direkt einlösen
                    </p>
                  </div>
                  <Link
                    href={`/gutscheine/${activeArticle.related_shop_slug}`}
                    className="bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 shadow-md transition shrink-0"
                  >
                    <Icons.Ticket className="w-4 h-4" />
                    <span>Zu den Gutscheinen</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}