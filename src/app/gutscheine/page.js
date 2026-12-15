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

const normalizeExternalUrl = (url) => {
  const clean = (url || "").trim();
  if (!clean) return "";
  if (clean === "#") return "#";
  if (/^https?:\/\//i.test(clean)) return clean;
  return `https://${clean}`;
};

const FAQ_ITEMS = [
  {
    q: "Wie funktionieren Gutscheincodes auf Gutschify.de?",
    a: "Wählen Sie einfach einen passenden Gutscheincode aus, kopieren Sie den Code und fügen Sie ihn im Warenkorb des jeweiligen Online-Shops an der Kasse ein.",
  },
  {
    q: "Ist die Nutzung von Gutschify.de wirklich kostenlos?",
    a: "Ja, alle Gutscheine, Rabattcodes und Angebote auf Gutschify.de sind für Sie dauerhaft kostenlos und ohne Registrierung nutzbar.",
  },
  {
    q: "Warum funktioniert ein Rabattcode manchmal nicht?",
    a: "Manche Aktionen gelten nur für bestimmte Produktgruppen, Neukunden oder einen Mindestbestellwert – oder ein Händler beendet eine Aktion vorzeitig.",
  },
  {
    q: "Was ist der Unterschied zwischen einem Gutscheincode und einem Deal?",
    a: "Bei einem Gutscheincode kopieren Sie einen Code für den Warenkorb. Bei einem Deal/Rabatt wird die Vergünstigung meist direkt über die Aktionsseite oder im Shop angewendet.",
  },
  {
    q: "Wie finanziert sich Gutschify.de?",
    a: "Ein Teil unserer Links sind Affiliate-Links. Wenn Sie über einen Partnerlink einkaufen, erhalten wir ggf. eine Provision – für Sie entstehen dadurch keine Mehrkosten.",
  },
];

const Icons = {
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  ChevronLeft: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  ),
  ChevronRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  ),
  ExternalLink: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  Copy: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  ),
  CheckCircle: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Plus: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Minus: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
    </svg>
  ),
};

function CategoryIcon({ slug = "", name = "" }) {
  const key = `${slug} ${name}`.toLowerCase();
  if (key.includes("mode") || key.includes("fashion") || key.includes("schuh")) {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    );
  }
  if (key.includes("elektronik") || key.includes("technik") || key.includes("solar")) {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    );
  }
  if (key.includes("wohnen") || key.includes("haus") || key.includes("garten") || key.includes("moebel")) {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    );
  }
  if (key.includes("reise") || key.includes("hotel") || key.includes("flug")) {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
      </svg>
    );
  }
  if (key.includes("beauty") || key.includes("pflege") || key.includes("kosmetik")) {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    );
  }
  return <Icons.Plus className="w-5 h-5" />;
}

export default function VoucherHomePage() {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Hero slider state
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  // Modal & UI states
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [copied, setCopied] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState("");
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [submittingNews, setSubmittingNews] = useState(false);
  const [newsStatus, setNewsStatus] = useState({ type: "", text: "" });

  const brandStripRef = useRef(null);
  const couponsSectionRef = useRef(null);

  useEffect(() => {
    const fetchAllHomeData = async () => {
      setLoading(true);
      try {
        const [bannerSnap, catSnap, storeSnap, voucherSnap, magSnap] =
          await Promise.all([
            getDocs(collection(db, "hero_banners")),
            getDocs(collection(db, "voucher_categories")),
            getDocs(collection(db, "voucher_stores")),
            getDocs(collection(db, "vouchers")),
            getDocs(collection(db, "voucher_magazines")),
          ]);

        setBanners(bannerSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

        setCategories(
          catSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (a.name || "").localeCompare(b.name || ""))
        );

        setStores(
          storeSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0))
        );

        setVouchers(
          voucherSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => {
              const scoreA = (a.is_featured ? 4 : 0) + (a.is_exclusive ? 2 : 0);
              const scoreB = (b.is_featured ? 4 : 0) + (b.is_exclusive ? 2 : 0);
              if (scoreB !== scoreA) return scoreB - scoreA;
              return (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0);
            })
        );

        setArticles(
          magSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort(
              (a, b) =>
                (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0)
            )
            .slice(0, 3)
        );
      } catch (err) {
        console.error("Home page Firestore error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllHomeData();
  }, []);

  const heroSlides = useMemo(() => {
    if (banners.length > 0) {
      return banners.map((b, i) => ({
        id: b.id || i,
        pill: b.pill || "Daily checked offers & discount codes",
        title: b.title || "The best deals. Your favorite shops.",
        highlight: b.highlight || "Save more.",
        subheadline: b.subtitle || "Tiefpreise sichern.",
        description:
          b.description ||
          "Geprüfte Gutscheincodes und tagesaktuelle Rabatte für beliebte Online-Shops in Deutschland.",
        image: b.image_url || "",
        badge: b.badge || "UP TO 50% save",
        ctaHref: b.link || "/gutscheine/sonder-angebote",
      }));
    }

    return [
      {
        id: "default-1",
        pill: "Daily checked offers & discount codes",
        title: "The best deals. Your favorite shops.",
        highlight: "Save more.",
        subheadline: "Tiefpreise sichern.",
        description:
          "Geprüfte Gutscheincodes und tagesaktuelle Rabatte für beliebte Online-Shops in Deutschland.",
        image: "",
        badge: "UP TO 50% save",
        ctaHref: "/gutscheine/sonder-angebote",
      },
    ];
  }, [banners]);

  useEffect(() => {
    if (heroPaused || heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroPaused, heroSlides.length]);

  const currentSlide = heroSlides[slideIdx % heroSlides.length] || heroSlides[0];

  const storeBySlug = useMemo(() => {
    const map = {};
    stores.forEach((s) => {
      if (s.slug) map[String(s.slug).toLowerCase()] = s;
    });
    return map;
  }, [stores]);

  const voucherCountByStore = useMemo(() => {
    const counts = {};
    vouchers.forEach((v) => {
      const slug = String(v.shop_slug || "").toLowerCase();
      if (slug) counts[slug] = (counts[slug] || 0) + 1;
    });
    return counts;
  }, [vouchers]);

  const shopCountByCategory = useMemo(() => {
    const counts = {};
    stores.forEach((s) => {
      const slug = String(s.category_slug || "").toLowerCase();
      if (slug) counts[slug] = (counts[slug] || 0) + 1;
    });
    return counts;
  }, [stores]);

  // 04 CATEGORIES: Up to 6 category cards in a row on desktop
  const topCategories = useMemo(() => categories.slice(0, 6), [categories]);

  // 05 SPONSORED / HOT OFFERS: 2 large cards side-by-side
  const sponsoredOffers = useMemo(() => {
    const flagged = vouchers.filter((v) => v.is_featured || v.is_exclusive);
    return (flagged.length >= 2 ? flagged : vouchers).slice(0, 2);
  }, [vouchers]);

  // 06 CURRENT COUPONS & DEALS: 8 items (4 cols x 2 rows on desktop)
  const currentCoupons = useMemo(() => vouchers.slice(0, 8), [vouchers]);

  // 07 TRUSTED SHOPS: 5 tiles in a row on desktop
  const trustedShops = useMemo(() => {
    const featured = stores.filter((s) => s.is_featured !== false);
    return (featured.length >= 5 ? featured : stores).slice(0, 5);
  }, [stores]);

  const scrollBrands = (dir) => {
    if (!brandStripRef.current) return;
    brandStripRef.current.scrollBy({
      left: dir * 260,
      behavior: "smooth",
    });
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setNewsStatus({ type: "", text: "" });

    if (!newsEmail.trim()) return;
    if (!gdprAccepted) {
      setNewsStatus({
        type: "error",
        text: "Bitte stimmen Sie der Datenschutzerklärung zu.",
      });
      return;
    }

    setSubmittingNews(true);
    try {
      await addDoc(collection(db, "newsletter_subscribers"), {
        email: newsEmail.trim().toLowerCase(),
        gdpr_consent: true,
        created_at: serverTimestamp(),
      });
      setNewsEmail("");
      setGdprAccepted(false);
      setNewsStatus({
        type: "success",
        text: "Vielen Dank! Sie wurden für den Deal-Alarm angemeldet.",
      });
    } catch (err) {
      console.error("Newsletter error:", err);
      setNewsStatus({
        type: "error",
        text: "Anmeldung fehlgeschlagen. Bitte später erneut versuchen.",
      });
    } finally {
      setSubmittingNews(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 pt-5 sm:pt-7 space-y-10 sm:space-y-12">
        {/* 02 HERO BANNER SLIDER */}
        <section
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          className="relative rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden min-h-[340px] sm:min-h-[400px] flex items-center"
        >
          {/* Mobile Background Image if available */}
          {currentSlide.image && (
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="md:hidden absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
            />
          )}

          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-5 sm:p-8 lg:p-10">
            {/* Left Text + Buttons */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ff6b00]/40 bg-orange-50/70 px-3.5 py-1 text-[11px] sm:text-xs font-bold text-[#0b1f38]">
                <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                <span>{currentSlide.pill}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.12] text-[#0b1f38]">
                {currentSlide.title}{" "}
                <span className="text-[#ff6b00]">{currentSlide.highlight}</span>
              </h1>

              <p className="text-base sm:text-lg font-extrabold text-[#ff6b00]">
                {currentSlide.subheadline}
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 max-w-xl">
                {currentSlide.description}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  href={currentSlide.ctaHref}
                  className="bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 shadow-sm transition"
                >
                  <span>Save now</span>
                  <Icons.ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    couponsSectionRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    })
                  }
                  className="bg-white hover:bg-slate-50 text-[#0b1f38] border border-slate-300 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition cursor-pointer"
                >
                  View coupons
                </button>
              </div>
            </div>

            {/* Right Image + Round Badge (Desktop/Tablet) */}
            <div className="hidden md:flex md:col-span-5 relative items-center justify-center">
              <div className="relative w-full h-[290px] rounded-2xl bg-slate-100 border border-slate-200/80 overflow-hidden flex items-center justify-center">
                {currentSlide.image ? (
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center px-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Gutschify Deals
                    </p>
                    <p className="text-xl font-black text-[#0b1f38] mt-1">
                      Geprüfte Aktionen
                    </p>
                  </div>
                )}

                {currentSlide.badge && (
                  <div className="w-24 h-24 rounded-full bg-white/95 border-2 border-[#ff6b00] shadow-lg flex flex-col items-center justify-center text-center p-2 absolute bottom-4 right-4">
                    <span className="text-xs font-black text-[#ff6b00] leading-tight">
                      {currentSlide.badge}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Slider Dots at Bottom Center */}
          {heroSlides.length > 1 && (
            <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setSlideIdx(i)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === slideIdx % heroSlides.length
                      ? "w-7 bg-[#ff6b00]"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          )}
        </section>

        {/* 03 TRUSTED BRANDS LOGO SLIDER */}
        <section className="space-y-3">
          <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Trusted Brands
          </h2>

          {loading ? (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-14 bg-white rounded-xl border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : stores.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-4 text-xs text-slate-500">
              Noch keine Marken im Backend hinterlegt.
            </div>
          ) : (
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBrands(-1)}
                aria-label="Marken nach links scrollen"
                className="hidden sm:flex w-9 h-9 rounded-full bg-white border border-slate-300 hover:border-[#ff6b00] text-[#0b1f38] items-center justify-center shrink-0 shadow-xs transition cursor-pointer"
              >
                <Icons.ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={brandStripRef}
                className="flex-1 flex items-center gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 no-scrollbar"
              >
                {stores.map((store) => (
                  <Link
                    key={store.id}
                    href={`/gutscheine/${store.slug}`}
                    className="snap-start shrink-0 w-[140px] h-[56px] bg-white rounded-xl border border-slate-200 hover:border-[#ff6b00] px-3 flex items-center justify-center grayscale hover:grayscale-0 transition shadow-2xs"
                  >
                    {store.logo_url ? (
                      <img
                        src={store.logo_url}
                        alt={store.name}
                        className="max-h-9 max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-xs font-black text-[#0b1f38] truncate">
                        {store.name}
                      </span>
                    )}
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollBrands(1)}
                aria-label="Marken nach rechts scrollen"
                className="hidden sm:flex w-9 h-9 rounded-full bg-white border border-slate-300 hover:border-[#ff6b00] text-[#0b1f38] items-center justify-center shrink-0 shadow-xs transition cursor-pointer"
              >
                <Icons.ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>

        {/* 04 CATEGORIES (6 CARDS IN A ROW ON DESKTOP) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
              Categories
            </h2>
            <Link
              href="/gutscheine/kategorien"
              className="text-xs sm:text-sm font-bold text-[#ff6b00] hover:underline"
            >
              Alle Kategorien &gt;
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-28 bg-white rounded-2xl border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : topCategories.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-xs text-slate-500">
              Noch keine Kategorien angelegt.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {topCategories.map((cat, idx) => {
                const count = shopCountByCategory[String(cat.slug || "").toLowerCase()] || 0;
                return (
                  <Link
                    key={cat.id}
                    href={`/gutscheine/kategorien?cat=${encodeURIComponent(cat.slug)}`}
                    className={`group bg-white rounded-2xl p-4 text-center border transition-all duration-200 hover:-translate-y-0.5 flex flex-col items-center justify-center ${
                      idx === 0
                        ? "border-dashed border-[#ff6b00]"
                        : "border-slate-200 hover:border-[#ff6b00]"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-orange-50 text-[#0b1f38] group-hover:text-[#ff6b00] flex items-center justify-center mb-2.5 transition">
                      <CategoryIcon slug={cat.slug} name={cat.name} />
                    </div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] truncate w-full">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {count} {count === 1 ? "Shop" : "Shops"}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* 05 SPONSORED / HOT OFFERS (2 LARGE CARDS SIDE-BY-SIDE) */}
        {!loading && sponsoredOffers.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
              Sponsored / Hot Offers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sponsoredOffers.map((item, idx) => {
                const matchedStore = storeBySlug[String(item.shop_slug || "").toLowerCase()];
                const offerHref =
                  normalizeExternalUrl(item.affiliate_url) ||
                  normalizeExternalUrl(matchedStore?.affiliate_url) ||
                  normalizeExternalUrl(matchedStore?.website_url) ||
                  `/gutscheine/${item.shop_slug}`;
                const isExternal = /^https?:\/\//i.test(offerHref);

                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row items-center gap-5"
                  >
                    <div className="w-full sm:w-40 h-32 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center overflow-hidden shrink-0">
                      {matchedStore?.logo_url ? (
                        <img
                          src={matchedStore.logo_url}
                          alt={item.shop_name}
                          className="max-h-20 max-w-[120px] object-contain p-2"
                        />
                      ) : (
                        <span className="text-lg font-black text-[#0b1f38]">
                          {item.shop_name}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 w-full space-y-2.5">
                      <span className="inline-block rounded-full border border-[#ff6b00] text-[#ff6b00] text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5">
                        {idx === 0 ? "GESPONSERT" : "HOT OFFER"}
                      </span>

                      <h3 className="text-base sm:text-lg font-black text-[#0b1f38] leading-snug line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-xs font-semibold text-slate-500">
                        {item.shop_name}
                        {item.discount_value ? ` | bis ${item.discount_value}` : ""}
                      </p>

                      <div className="pt-1">
                        {isExternal ? (
                          <a
                            href={offerHref}
                            target="_blank"
                            rel="sponsored nofollow noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-[#ff6b00] text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white font-bold text-xs px-4 py-2.5 transition"
                          >
                            <span>Zum Angebot</span>
                            <Icons.ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <Link
                            href={offerHref}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#ff6b00] text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white font-bold text-xs px-4 py-2.5 transition"
                          >
                            <span>Zum Angebot</span>
                            <Icons.ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* 06 CURRENT COUPONS & DEALS (8 ITEMS: 4 COLS x 2 ROWS ON DESKTOP) */}
        <section ref={couponsSectionRef} className="space-y-4 scroll-mt-20">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
              Current Coupons &amp; Deals
            </h2>
            <Link
              href="/gutscheine/sonder-angebote"
              className="text-xs sm:text-sm font-bold text-[#ff6b00] hover:underline"
            >
              Alle Deals ansehen &gt;
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div key={n} className="h-44 bg-white rounded-2xl border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : currentCoupons.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              Noch keine Gutscheine oder Deals veröffentlicht.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentCoupons.map((v) => {
                const matchedStore = storeBySlug[String(v.shop_slug || "").toLowerCase()];
                const dealHref =
                  normalizeExternalUrl(v.affiliate_url) ||
                  normalizeExternalUrl(matchedStore?.affiliate_url) ||
                  `/gutscheine/${v.shop_slug}`;

                return (
                  <div
                    key={v.id}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-[#ff6b00] p-4 shadow-2xs flex flex-col justify-between transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="h-9 px-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center max-w-[120px] overflow-hidden">
                          {matchedStore?.logo_url ? (
                            <img
                              src={matchedStore.logo_url}
                              alt={v.shop_name}
                              className="max-h-6 max-w-full object-contain"
                            />
                          ) : (
                            <span className="text-xs font-black text-[#0b1f38] truncate">
                              {v.shop_name}
                            </span>
                          )}
                        </div>

                        {v.discount_value && (
                          <span className="rounded-full border border-[#ff6b00] text-[#ff6b00] text-[11px] font-black px-2.5 py-0.5 shrink-0">
                            {v.discount_value}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-extrabold text-[#0b1f38] leading-snug line-clamp-2">
                        {v.title}
                      </h3>
                    </div>

                    <div className="pt-4">
                      {v.type === "code" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedVoucher(v);
                            setCopied(false);
                          }}
                          className="w-full rounded-xl border border-[#ff6b00] text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white font-bold text-xs py-2.5 px-3 transition cursor-pointer"
                        >
                          Code anzeigen
                        </button>
                      ) : /^https?:\/\//i.test(dealHref) ? (
                        <a
                          href={dealHref}
                          target="_blank"
                          rel="sponsored nofollow noopener noreferrer"
                          className="w-full rounded-xl border border-[#ff6b00] text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white font-bold text-xs py-2.5 px-3 inline-flex items-center justify-center gap-1.5 transition"
                        >
                          <span>Zum Angebot</span>
                          <Icons.ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={dealHref}
                          className="w-full rounded-xl border border-[#ff6b00] text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white font-bold text-xs py-2.5 px-3 inline-flex items-center justify-center gap-1.5 transition"
                        >
                          <span>Zum Angebot</span>
                          <Icons.ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 07 TRUSTED SHOPS (5 TILES IN A ROW ON DESKTOP) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
              Trusted Shops
            </h2>
            <Link
              href="/gutscheine/geschaeft"
              className="text-xs sm:text-sm font-bold text-[#ff6b00] hover:underline"
            >
              Alle Shops &gt;
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="h-36 bg-white rounded-2xl border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : trustedShops.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-xs text-slate-500">
              Noch keine Trusted Shops vorhanden.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {trustedShops.map((store) => {
                const count = voucherCountByStore[String(store.slug || "").toLowerCase()] || 0;
                return (
                  <Link
                    key={store.id}
                    href={`/gutscheine/${store.slug}`}
                    className="group bg-white rounded-2xl border border-slate-200 hover:border-[#ff6b00] p-4 text-center flex flex-col items-center justify-between transition"
                  >
                    <div className="w-full h-14 flex items-center justify-center mb-3">
                      {store.logo_url ? (
                        <img
                          src={store.logo_url}
                          alt={store.name}
                          className="max-h-11 max-w-[120px] object-contain"
                        />
                      ) : (
                        <span className="text-base font-black text-[#0b1f38]">
                          {store.name?.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="w-full">
                      <h3 className="text-sm font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] truncate">
                        {store.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {count} {count === 1 ? "Gutschein" : "Gutscheine"}
                      </p>
                      <span className="block w-10 h-0.5 bg-[#ff6b00] mx-auto mt-2.5 rounded-full" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* 08 SPARTIPPS & BLOG (LATEST 3 POSTS) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
              Spartipps &amp; Blog
            </h2>
            <Link
              href="/gutscheine/magazine"
              className="text-xs sm:text-sm font-bold text-[#ff6b00] hover:underline"
            >
              Alle Beiträge &gt;
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-64 bg-white rounded-2xl border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-xs text-slate-500">
              Noch keine Magazin-Beiträge veröffentlicht.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {articles.map((art) => (
                <Link
                  key={art.id}
                  href={`/gutscheine/magazine/${art.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-[#ff6b00] overflow-hidden flex flex-col transition"
                >
                  <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                    {art.cover_image ? (
                      <img
                        src={art.cover_image}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-bold text-slate-400">
                        Gutschify Magazin
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#ff6b00]">
                      {art.category || "Ratgeber"}
                      {art.read_time ? ` | ${art.read_time}` : ""}
                    </p>
                    <h3 className="text-base font-black text-[#0b1f38] group-hover:text-[#ff6b00] leading-snug line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {art.subtitle || art.content}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 09 ÜBER GUTSCHIFY (IMAGE LEFT, TEXT RIGHT) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-2xs">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38] mb-4">
            Über Gutschify
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <div className="w-full h-52 sm:h-60 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                {currentSlide.image ? (
                  <img
                    src={currentSlide.image}
                    alt="Über Gutschify"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center px-4">
                    <span className="text-2xl font-black text-[#0b1f38]">
                      Gutschify
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      Clever sparen beim Online-Shopping
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <h3 className="text-lg sm:text-xl font-black text-[#0b1f38]">
                Geprüfte Gutscheine &amp; aktuelle Angebote für Deutschland
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Auf Gutschify finden Sie täglich geprüfte Gutscheincodes,
                Rabattaktionen und Sonderangebote bekannter Online-Shops an
                einem übersichtlichen Ort. Unser Ziel ist es, Ihnen die Suche
                nach passenden Preisvorteilen so einfach wie möglich zu machen.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Vor der Veröffentlichung prüfen wir Aktionen sorgfältig und
                aktualisieren Inhalte regelmäßig, damit Sie beim Einkaufen Zeit
                und Geld sparen können.
              </p>

              {aboutExpanded && (
                <div className="space-y-3 pt-1">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Ob Elektronik, Mode, Wohnen oder Reisen – Sie vergleichen
                    aktuelle Angebote direkt und lösen passende Codes bequem im
                    Warenkorb des jeweiligen Partnershops ein.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Da Händler Aktionen jederzeit anpassen können, empfehlen wir
                    vor dem Abschluss der Bestellung stets einen kurzen Blick auf
                    die jeweiligen Shop-Bedingungen.
                  </p>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAboutExpanded((prev) => !prev)}
                  className="rounded-xl border border-[#ff6b00] text-[#ff6b00] hover:bg-[#ff6b00] hover:text-white font-bold text-xs px-4 py-2.5 transition cursor-pointer"
                >
                  {aboutExpanded ? "Weniger anzeigen" : "Mehr lesen"}
                </button>
                <Link
                  href="/about"
                  className="text-xs font-bold text-[#0b1f38] hover:text-[#ff6b00] transition"
                >
                  Vollständige Über-uns-Seite →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 10 HÄUFIGE FRAGEN (ACCORDION, FIRST OPEN BY DEFAULT) */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0b1f38]">
            Häufige Fragen
          </h2>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className={`bg-white rounded-2xl border transition ${
                    isOpen ? "border-[#ff6b00]" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-extrabold text-[#0b1f38]">
                      {faq.q}
                    </span>
                    <span className="text-[#ff6b00] shrink-0">
                      {isOpen ? (
                        <Icons.Minus className="w-4 h-4" />
                      ) : (
                        <Icons.Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 11 NEWSLETTER (FULL-WIDTH BAND + GDPR CHECKBOX) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-2xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1 max-w-md">
              <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
                Keine Deals verpassen
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Aktuelle Gutscheine und Angebote direkt per E-Mail erhalten.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="w-full lg:w-auto space-y-2.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="E-Mail-Adresse"
                  className="w-full sm:w-72 px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0b1f38] outline-none focus:border-[#ff6b00]"
                />
                <button
                  type="submit"
                  disabled={submittingNews}
                  className="rounded-xl border border-[#ff6b00] bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm px-6 py-3 transition shrink-0 disabled:opacity-60 cursor-pointer"
                >
                  {submittingNews ? "Lädt..." : "Abonnieren"}
                </button>
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={gdprAccepted}
                  onChange={(e) => setGdprAccepted(e.target.checked)}
                  className="rounded border-slate-300 text-[#ff6b00] focus:ring-[#ff6b00]"
                />
                <span>
                  Ich stimme der{" "}
                  <Link href="/datenschutz" className="text-[#ff6b00] underline font-semibold">
                    Datenschutzerklärung
                  </Link>{" "}
                  zu.
                </span>
              </label>

              {newsStatus.text && (
                <p
                  className={`text-xs font-bold ${
                    newsStatus.type === "error" ? "text-red-600" : "text-emerald-700"
                  }`}
                >
                  {newsStatus.text}
                </p>
              )}
            </form>
          </div>
        </section>
      </div>

      {/* CODE REVEAL MODAL */}
      {selectedVoucher && (
        <div
          onClick={() => setSelectedVoucher(null)}
          className="fixed inset-0 z-50 bg-[#0b1f38]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative text-center"
          >
            <button
              type="button"
              onClick={() => setSelectedVoucher(null)}
              aria-label="Schließen"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer"
            >
              <Icons.Close className="w-4 h-4" />
            </button>

            <span className="inline-block bg-orange-100 text-[#ff6b00] text-xs font-black uppercase px-3 py-1 rounded-full">
              {selectedVoucher.shop_name} • {selectedVoucher.discount_value}
            </span>

            <h3 className="text-lg font-black text-[#0b1f38] mt-3 leading-snug">
              {selectedVoucher.title}
            </h3>

            {selectedVoucher.code ? (
              <div className="mt-5 bg-slate-50 border-2 border-dashed border-[#ff6b00] rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Dein Gutscheincode
                </p>
                <p className="font-mono text-2xl font-black tracking-widest text-[#0b1f38]">
                  {selectedVoucher.code}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyCode(selectedVoucher.code)}
                  className="mt-3 w-full bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-bold text-sm py-2.5 rounded-xl inline-flex items-center justify-center gap-2 transition cursor-pointer"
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
              href={
                normalizeExternalUrl(selectedVoucher.affiliate_url) ||
                normalizeExternalUrl(
                  storeBySlug[String(selectedVoucher.shop_slug || "").toLowerCase()]
                    ?.affiliate_url
                ) ||
                normalizeExternalUrl(
                  storeBySlug[String(selectedVoucher.shop_slug || "").toLowerCase()]
                    ?.website_url
                ) ||
                "#"
              }
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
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