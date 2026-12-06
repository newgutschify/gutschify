"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const CATEGORY_FAQS = [
  {
    q: "Welche Gutscheine finde ich in den einzelnen Kategorien?",
    a: "In jeder Themenwelt entdecken Sie täglich geprüfte Gutscheincodes, exklusive Neukunden-Rabatte und aktuelle Saison-Deals passender Online-Shops – von Technik und Mode bis hin zu Wohnen, Reisen und Beauty.",
  },
  {
    q: "Wie finde ich schnell den passenden Rabattcode für meinen Einkauf?",
    a: "Klicken Sie oben einfach auf eine der Bento-Kategorien oder nutzen Sie die Live-Suche und die Filter-Tabs (Codes, Angebote oder Ihre persönliche Merkliste). Alle passenden Deals erscheinen sofort übersichtlich.",
  },
  {
    q: "Werden die Kategorien, Marken und Angebote regelmäßig aktualisiert?",
    a: "Ja, unsere Datenbank wird laufend gepflegt. Sobald neue Partner-Shops oder Aktionscodes im Backend veröffentlicht werden, erscheinen sie automatisch inklusive Rabatt-Berechnung in der passenden Kategorie.",
  },
  {
    q: "Sind alle Gutscheine in den Kategorien kostenlos einlösbar?",
    a: "Alle Rabattcodes und Sonderaktionen auf Gutschify sind zu 100 % kostenlos und ohne Registrierung nutzbar. Klicken Sie einfach auf „Code anzeigen“, kopieren Sie den Code und lösen Sie ihn im Shop ein.",
  },
];

// Crisp Inline SVG Icons (Zero Emojis)
const Icons = {
  Layers: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  Heart: ({ filled = false, className = "w-4 h-4" }) => (
    <svg
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  Ticket: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
  CheckCircle: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Sparkles: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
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
  Tag: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
  ),
};

// Smart Vector SVG Resolver for Category Bento Cards
function CategoryVectorGraphic({ slug = "", name = "", className = "w-6 h-6" }) {
  const key = `${slug} ${name}`.toLowerCase();

  if (key.includes("elektronik") || key.includes("technik") || key.includes("solar") || key.includes("handy") || key.includes("computer")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    );
  }
  if (key.includes("mode") || key.includes("fashion") || key.includes("schuh") || key.includes("kleid")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    );
  }
  if (key.includes("haus") || key.includes("wohnen") || key.includes("moebel") || key.includes("küche") || key.includes("kueche")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    );
  }
  if (key.includes("garten") || key.includes("outdoor") || key.includes("pflanz")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    );
  }
  if (key.includes("reise") || key.includes("hotel") || key.includes("flug") || key.includes("urlaub")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
      </svg>
    );
  }
  if (key.includes("beauty") || key.includes("parfum") || key.includes("pflege") || key.includes("kosmetik")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    );
  }
  if (key.includes("sport") || key.includes("fitness") || key.includes("bike")) {
    return (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
      </svg>
    );
  }
  return <Icons.Tag className={className} />;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedSlug, setSelectedSlug] = useState("ALL");
  const [offerFilter, setOfferFilter] = useState("all"); // all | code | deal | saved
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState({});
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Newsletter state
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const sectionsRef = useRef(null);

  // Support optional ?cat=slug query parameter cleanly
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("cat");
      if (catParam) setSelectedSlug(catParam);
    }
  }, []);

  // 100% Live Firebase Firestore Fetch
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [catSnap, storeSnap, voucherSnap] = await Promise.all([
          getDocs(collection(db, "voucher_categories")),
          getDocs(collection(db, "voucher_stores")),
          getDocs(collection(db, "vouchers")),
        ]);

        const catsList = catSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""));

        const storesList = storeSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

        const vouchersList = voucherSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => {
            if ((b.is_featured ? 1 : 0) !== (a.is_featured ? 1 : 0)) {
              return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
            }
            return (b.likes || 0) - (a.likes || 0);
          });

        setCategories(catsList);
        setStores(storesList);
        setVouchers(vouchersList);
      } catch (err) {
        console.error("Firebase categories page error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  // Store lookup by slug
  const storeLookup = useMemo(() => {
    const map = {};
    stores.forEach((s) => {
      if (s.slug) map[s.slug.toLowerCase()] = s;
    });
    return map;
  }, [stores]);

  // Rich per-category analytics (vouchers list, partner stores stack, max discount)
  const categoryAnalytics = useMemo(() => {
    const map = {};

    categories.forEach((c) => {
      const slug = (c.slug || "").toLowerCase();
      map[slug] = {
        vouchers: [],
        stores: [],
        bestDiscount: "",
        bestNum: -1,
      };
    });

    stores.forEach((s) => {
      const slug = (s.category_slug || "").toLowerCase();
      if (map[slug]) {
        map[slug].stores.push(s);
      }
    });

    vouchers.forEach((v) => {
      const store = storeLookup[(v.shop_slug || "").toLowerCase()];
      const slug = (v.category_slug || store?.category_slug || "").toLowerCase();
      if (!slug || !map[slug]) return;

      map[slug].vouchers.push(v);

      // Ensure store is also represented in the category's mini avatar stack
      if (store && !map[slug].stores.some((existing) => existing.id === store.id)) {
        map[slug].stores.push(store);
      }

      const num = parseFloat((v.discount_value || "").replace(/[^0-9.]/g, "")) || 0;
      if (num > map[slug].bestNum && v.discount_value) {
        map[slug].bestNum = num;
        map[slug].bestDiscount = v.discount_value;
      }
    });

    return map;
  }, [categories, stores, vouchers, storeLookup]);

  const savedCount = useMemo(
    () => Object.values(savedIds).filter(Boolean).length,
    [savedIds]
  );

  // Visible categories based on Bento selection + Search query
  const visibleCategories = useMemo(() => {
    return categories.filter((cat) => {
      const slug = (cat.slug || "").toLowerCase();
      const matchesTile =
        selectedSlug === "ALL" || slug === selectedSlug.toLowerCase();

      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesTile;

      const catVouchers = categoryAnalytics[slug]?.vouchers || [];
      const matchesCat =
        (cat.name || "").toLowerCase().includes(q) ||
        (cat.description || "").toLowerCase().includes(q);
      const matchesVoucher = catVouchers.some(
        (v) =>
          (v.shop_name || "").toLowerCase().includes(q) ||
          (v.title || "").toLowerCase().includes(q)
      );

      return matchesTile && (matchesCat || matchesVoucher);
    });
  }, [categories, selectedSlug, searchQuery, categoryAnalytics]);

  const handleBentoSelect = (slug) => {
    const next = selectedSlug.toLowerCase() === slug.toLowerCase() ? "ALL" : slug;
    setSelectedSlug(next);
    if (next !== "ALL") {
      sectionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
        source: "kategorien",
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
      {/* 1. ARCHITECTURAL DARK-NAVY HERO + LIVE SEARCH */}
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#112c4e] to-[#081628] text-white relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#ff6b00]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-24 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest text-orange-300 mb-4">
                <Icons.Layers className="w-3.5 h-3.5" />
                <span>Themenwelten & Rabatt-Katalog</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Entdecke alle{" "}
                <span className="text-[#ff6b00]">Gutschein-Kategorien</span>
              </h1>

              <p className="text-xs sm:text-sm lg:text-base text-slate-300 mt-3 max-w-xl leading-relaxed">
                Wähle deine Wunsch-Kategorie, vergleiche Partner-Marken auf einen Blick und sichere dir sofort geprüfte Aktionscodes.
              </p>

              {/* Search Bar */}
              <div className="mt-6 max-w-lg relative">
                <Icons.Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Kategorie, Shop oder Deal suchen..."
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

            {/* Right Live Telemetry Bento */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">
                  Kategorien
                </span>
                <p className="text-2xl sm:text-3xl font-black text-white mt-1">
                  {loading ? "—" : categories.length}
                </p>
                <span className="text-[10px] text-emerald-300 font-semibold mt-1 block">
                  Kuratiert
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">
                  Angebote
                </span>
                <p className="text-2xl sm:text-3xl font-black text-[#ff6b00] mt-1">
                  {loading ? "—" : vouchers.length}
                </p>
                <span className="text-[10px] text-slate-300 font-semibold mt-1 block">
                  Geprüft
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">
                  Shops
                </span>
                <p className="text-2xl sm:text-3xl font-black text-white mt-1">
                  {loading ? "—" : stores.length}
                </p>
                <span className="text-[10px] text-orange-300 font-semibold mt-1 block">
                  Partner
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE BENTO CATEGORY EXPLORER CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-44 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center shadow-sm">
            <p className="text-sm font-bold text-slate-700">
              Noch keine Kategorien in Firebase angelegt.
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Lege Kategorien im Admin-Panel unter <code className="font-mono">/admin/gutscheine</code> an.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const slug = (cat.slug || "").toLowerCase();
              const isSelected = selectedSlug.toLowerCase() === slug;
              const stats = categoryAnalytics[slug] || {
                vouchers: [],
                stores: [],
                bestDiscount: "",
              };

              return (
                <button
                  key={cat.id}
                  onClick={() => handleBentoSelect(cat.slug)}
                  className={`text-left group relative rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? "bg-[#0b1f38] text-white border-[#ff6b00] ring-2 ring-[#ff6b00]/40 shadow-2xl -translate-y-1"
                      : "bg-white text-[#0b1f38] border-slate-200/90 shadow-md shadow-[#0b1f38]/5 hover:border-[#ff6b00] hover:shadow-xl hover:-translate-y-1"
                  }`}
                >
                  {/* Top Row: Vector Icon + Auto Max Rabatt Pill */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors overflow-hidden ${
                          isSelected
                            ? "bg-[#ff6b00] text-white"
                            : "bg-orange-50 text-[#ff6b00] group-hover:bg-[#0b1f38] group-hover:text-white"
                        }`}
                      >
                        {cat.image_url || cat.icon_url ? (
                          <img
                            src={cat.image_url || cat.icon_url}
                            alt={cat.name}
                            className="w-7 h-7 object-contain"
                          />
                        ) : (
                          <CategoryVectorGraphic slug={cat.slug} name={cat.name} />
                        )}
                      </div>

                      {stats.bestDiscount ? (
                        <span
                          className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                            isSelected
                              ? "bg-white/15 text-orange-300"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          Bis {stats.bestDiscount}
                        </span>
                      ) : (
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            isSelected
                              ? "bg-white/10 text-slate-300"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          Themenwelt
                        </span>
                      )}
                    </div>

                    <h2
                      className={`font-black text-base leading-snug transition ${
                        isSelected
                          ? "text-white"
                          : "text-[#0b1f38] group-hover:text-[#ff6b00]"
                      }`}
                    >
                      {cat.name}
                    </h2>

                    <p
                      className={`text-xs mt-1 line-clamp-1 ${
                        isSelected ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {cat.description || "Geprüfte Gutscheincodes & Deals"}
                    </p>
                  </div>

                  {/* Bottom Row: Overlapping Partner Brand Avatars + Offer Count */}
                  <div
                    className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 ${
                      isSelected ? "border-white/10" : "border-slate-100"
                    }`}
                  >
                    {stats.stores.length > 0 ? (
                      <div className="flex items-center -space-x-2">
                        {stats.stores.slice(0, 3).map((st) => (
                          <div
                            key={st.id}
                            title={st.name}
                            className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center overflow-hidden shadow-2xs"
                          >
                            {st.logo_url ? (
                              <img
                                src={st.logo_url}
                                alt={st.name}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : (
                              <span className="text-[8px] font-black text-[#0b1f38]">
                                {st.name?.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                        ))}
                        {stats.stores.length > 3 && (
                          <span
                            className={`pl-3 text-[10px] font-bold ${
                              isSelected ? "text-slate-300" : "text-slate-400"
                            }`}
                          >
                            +{stats.stores.length - 3}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span
                        className={`text-[10px] font-semibold ${
                          isSelected ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        Partner-Deals
                      </span>
                    )}

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                        isSelected ? "text-[#ff6b00]" : "text-[#0b1f38] group-hover:text-[#ff6b00]"
                      }`}
                    >
                      <span>
                        {stats.vouchers.length}{" "}
                        {stats.vouchers.length === 1 ? "Angebot" : "Angebote"}
                      </span>
                      <Icons.ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. STICKY FILTER & MERKLISTE CONTROL BAR */}
      <section ref={sectionsRef} className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 scroll-mt-24">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:px-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
          {/* Offer Type + Saved Merkliste Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: "Alle Angebote" },
              { id: "code", label: "Gutscheincodes" },
              { id: "deal", label: "Direkt-Deals" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setOfferFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  offerFilter === tab.id
                    ? "bg-[#0b1f38] text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              onClick={() =>
                setOfferFilter(offerFilter === "saved" ? "all" : "saved")
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                offerFilter === "saved"
                  ? "bg-[#ff6b00] text-white shadow-xs"
                  : "bg-orange-50 text-[#ff6b00] hover:bg-orange-100"
              }`}
            >
              <Icons.Heart filled={savedCount > 0} className="w-3.5 h-3.5" />
              <span>Merkliste ({savedCount})</span>
            </button>
          </div>

          {/* Active Category Filter Pill */}
          {selectedSlug !== "ALL" && (
            <button
              onClick={() => setSelectedSlug("ALL")}
              className="inline-flex items-center gap-1.5 bg-[#0b1f38] hover:bg-[#ff6b00] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition"
            >
              <span>Filter: {categories.find((c) => c.slug === selectedSlug)?.name || selectedSlug}</span>
              <Icons.Close className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* 4. CATEGORY-BY-CATEGORY TICKET SHOWCASE ROWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 space-y-14">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-64 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : (
          visibleCategories.map((cat) => {
            const catSlug = (cat.slug || "").toLowerCase();
            const rawVouchers = categoryAnalytics[catSlug]?.vouchers || [];

            const filteredCatVouchers = rawVouchers.filter((v) => {
              if (offerFilter === "code" && v.type !== "code") return false;
              if (offerFilter === "deal" && v.type !== "deal") return false;
              if (offerFilter === "saved" && !savedIds[v.id]) return false;
              if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const matchesSelf =
                  (v.shop_name || "").toLowerCase().includes(q) ||
                  (v.title || "").toLowerCase().includes(q);
                const matchesCatName = (cat.name || "").toLowerCase().includes(q);
                return matchesSelf || matchesCatName;
              }
              return true;
            });

            // Hide empty categories when user specifically filtered for "Merkliste" or "Nur Codes"
            if (filteredCatVouchers.length === 0 && offerFilter !== "all") {
              return null;
            }

            const isExpanded = selectedSlug.toLowerCase() === catSlug;
            const displayedList = isExpanded
              ? filteredCatVouchers
              : filteredCatVouchers.slice(0, 4);

            return (
              <div key={cat.id}>
                {/* Category Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-5 border-b border-slate-200/90">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#0b1f38] text-[#ff6b00] flex items-center justify-center shrink-0">
                      <CategoryVectorGraphic slug={cat.slug} name={cat.name} className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
                        {cat.name}
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {cat.description || `Aktuelle Gutscheine & Rabattcodes für ${cat.name}`}
                      </p>
                    </div>
                  </div>

                  {filteredCatVouchers.length > 0 && (
                    <button
                      onClick={() => setSelectedSlug(isExpanded ? "ALL" : cat.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#ff6b00] hover:text-[#0b1f38] transition shrink-0"
                    >
                      <span>
                        {isExpanded
                          ? "Weniger anzeigen"
                          : `Alle ${filteredCatVouchers.length} anzeigen`}
                      </span>
                      <Icons.ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Perforated Ticket Voucher Cards */}
                {displayedList.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-dashed border-slate-300/90 p-7 text-center text-xs font-semibold text-slate-400">
                    Aktuell noch keine Gutscheine in der Kategorie „{cat.name}“ hinterlegt.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {displayedList.map((v) => {
                      const matchedStore = storeLookup[(v.shop_slug || "").toLowerCase()];
                      const isSaved = !!savedIds[v.id];

                      return (
                        <div
                          key={v.id}
                          onClick={() => {
                            setSelectedVoucher(v);
                            setCopied(false);
                          }}
                          className="group cursor-pointer bg-white rounded-2xl border border-slate-200/90 flex flex-col justify-between shadow-xs hover:shadow-2xl hover:shadow-[#0b1f38]/12 hover:border-[#ff6b00]/70 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                        >
                          {/* Top Ticket Header */}
                          <div className="p-4 pb-3 flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                                v.type === "code"
                                  ? "bg-[#0b1f38] text-white"
                                  : "bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {v.type === "code" ? "Gutscheincode" : "Angebot"}
                            </span>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSave(v.id);
                              }}
                              aria-label="Merken"
                              className={`p-1.5 rounded-full transition ${
                                isSaved
                                  ? "text-[#ff6b00] bg-orange-50"
                                  : "text-slate-300 hover:text-[#ff6b00] hover:bg-slate-50"
                              }`}
                            >
                              <Icons.Heart filled={isSaved} className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Brand Logo + Discount Value */}
                          <div className="px-4 py-2 flex items-center justify-between gap-3">
                            <div className="h-12 w-24 rounded-xl bg-[#f8fafc] border border-slate-100 flex items-center justify-center p-2 overflow-hidden">
                              {matchedStore?.logo_url ? (
                                <img
                                  src={matchedStore.logo_url}
                                  alt={v.shop_name}
                                  className="max-h-8 max-w-full object-contain"
                                />
                              ) : (
                                <span className="text-xs font-black text-[#0b1f38] truncate">
                                  {v.shop_name}
                                </span>
                              )}
                            </div>

                            <div className="text-right">
                              <span className="block text-2xl font-black text-[#ff6b00] leading-none">
                                {v.discount_value || "Deal"}
                              </span>
                              <span className="block text-[10px] font-bold uppercase text-slate-400 mt-1">
                                {v.discount_label || "Rabatt"}
                              </span>
                            </div>
                          </div>

                          {/* Title */}
                          <div className="px-4 pt-2 pb-4 flex-1">
                            <p className="text-[11px] font-extrabold text-slate-400">
                              {v.shop_name}
                            </p>
                            <h3 className="text-xs sm:text-sm font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] transition line-clamp-2 mt-0.5 leading-snug">
                              {v.title}
                            </h3>
                          </div>

                          {/* Perforated Ticket Divider with Semicircular Notches */}
                          <div className="relative flex items-center">
                            <span className="w-4 h-4 rounded-full bg-[#f4f6fa] border-r border-slate-200 -ml-2 shrink-0" />
                            <div className="flex-1 border-t border-dashed border-slate-200" />
                            <span className="w-4 h-4 rounded-full bg-[#f4f6fa] border-l border-slate-200 -mr-2 shrink-0" />
                          </div>

                          {/* Bottom Ticket Action */}
                          <div className="p-3.5 pt-2.5">
                            <div className="w-full bg-slate-100 group-hover:bg-[#ff6b00] text-[#0b1f38] group-hover:text-white font-extrabold text-xs py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5">
                              <span>
                                {v.type === "code" ? "Code anzeigen" : "Zum Angebot"}
                              </span>
                              <Icons.ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* 5. SPLIT-IMAGE GUTSCHIFY INSIDERS NEWSLETTER CARD */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative min-h-[210px] sm:min-h-[240px] bg-[#0b1f38] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80"
              alt="Gutschify Insiders"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f38]/95 via-[#0b1f38]/45 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-black text-base sm:text-lg leading-snug">
                Deine Lieblingsmarken zum Bestpreis
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                Spare bares Geld mit unseren exklusiven Kategorie-Deals.
              </p>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
              Gutschify Insiders
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Erhalte die besten Rabatt-Updates und geprüfte Gutscheine jede Woche direkt in dein Postfach.
            </p>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-bold px-4 py-3 rounded-xl">
                <Icons.CheckCircle className="w-4 h-4 shrink-0" />
                <span>Willkommen bei den Gutschify Insiders!</span>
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
                  className="bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl transition shrink-0 disabled:opacity-50"
                >
                  {submitting ? "Speichert..." : "Jetzt sichern"}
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

      {/* 6. KATEGORIEN & GUTSCHEINE – FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-20">
        <div className="text-center mb-8">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
            Alles was du wissen musst
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0b1f38] mt-1">
            Kategorien & Gutscheine – FAQs
          </h2>
        </div>

        <div className="space-y-3.5">
          {CATEGORY_FAQS.map((faq, idx) => {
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