"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copiedCode, setCopiedCode] = useState(null);
  const [deals, setDeals] = useState([]);
  const dealsScrollRef = useRef(null);

  const heroSlides = [
    {
      title1: "Die besten Deals.",
      title2: "Deine Lieblingsshops.",
      highlight: "Mehr sparen.",
      desc: "Entdecke aktuelle Gutscheine, Rabattcodes und attraktive Angebote aus Fashion, Elektronik sowie Haus & Garten.",
      badge: "70%",
      cta: "Jetzt sparen",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=85",
    },
    {
      title1: "Top Technik Deals.",
      title2: "Starke Marken.",
      highlight: "Tiefpreise sichern.",
      desc: "Spare bei Smartphones, 4K Fernsehern, Haushaltsgeräten und Gaming-Zubehör mit täglich geprüften Rabattcodes.",
      badge: "50%",
      cta: "Technik entdecken",
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1600&q=85",
    },
    {
      title1: "Schöner Wohnen.",
      title2: "Haus & Garten.",
      highlight: "Exklusive Rabatte.",
      desc: "Möbel, Deko und Garten-Highlights zu unschlagbaren Preisen. Täglich neue Gutscheine für dein Zuhause.",
      badge: "60%",
      cta: "Wohn-Deals ansehen",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
    },
  ];

  const fallbackDeals = [
    {
      id: "f1",
      title: "Nike Air Max Sneaker",
      discount_badge: "50",
      old_price: 129.99,
      price: 64.99,
      rating: 4.8,
      reviews: 328,
      affiliate_url: "#",
      image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "f2",
      title: "Philips Airfryer XXL",
      discount_badge: "35",
      old_price: 149.99,
      price: 96.99,
      rating: 4.7,
      reviews: 241,
      affiliate_url: "#",
      image_url: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "f3",
      title: "DeLonghi Kaffeevollautomat",
      discount_badge: "40",
      old_price: 499.0,
      price: 299.0,
      rating: 4.9,
      reviews: 190,
      affiliate_url: "#",
      image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "f4",
      title: "Samsung Crystal 4K TV",
      discount_badge: "30",
      old_price: 699.0,
      price: 489.0,
      rating: 4.6,
      reviews: 402,
      affiliate_url: "#",
      image_url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "f5",
      title: "Dyson V11 Staubsauger",
      discount_badge: "45",
      old_price: 449.0,
      price: 249.0,
      rating: 4.8,
      reviews: 275,
      affiliate_url: "#",
      image_url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80",
    },
  ];

  // Auto-slide Hero
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Fetch Live Products from Supabase (fallback to curated deals if < 5)
  useEffect(() => {
    const loadDeals = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(8);

        if (!error && data && data.length > 0) {
          const combined = [...data, ...fallbackDeals].slice(0, Math.max(5, data.length));
          setDeals(combined);
        } else {
          setDeals(fallbackDeals);
        }
      } catch {
        setDeals(fallbackDeals);
      }
    };
    loadDeals();
  }, []);

  const vouchers = [
    {
      shop: "zalando",
      shopClass: "text-[#ff6900] font-extrabold text-xl tracking-tight",
      title: "20 € Rabatt",
      sub: "ab 100 € Mindestbestellwert",
      code: "GUTSCHIFY20",
      btnText: "Gutschein anzeigen",
    },
    {
      shop: "MediaMarkt",
      shopClass: "text-[#df0000] font-black italic text-lg tracking-tight",
      title: "15 % Rabatt",
      sub: "auf ausgewählte Technik",
      code: "TECH15",
      btnText: "Code anzeigen",
    },
    {
      shop: "OTTO",
      shopClass: "text-[#e30613] font-black text-2xl tracking-wider",
      title: "10 € Rabatt",
      sub: "ab 75 € Bestellwert",
      code: "OTTO10",
      btnText: "Gutschein sichern",
    },
  ];

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2200);
  };

  const scrollDeals = (dir) => {
    if (dealsScrollRef.current) {
      dealsScrollRef.current.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
    }
  };

  const formatEuro = (val) => {
    const num = Number(val);
    if (isNaN(num)) return "0,00 €";
    return num.toFixed(2).replace(".", ",") + " €";
  };

  const slide = heroSlides[currentSlide];

  return (
    <div className="bg-[#f3f6fa] min-h-screen font-sans text-[#0b1f38]">

      {/* 1. FULL-BLEED HERO CAROUSEL (Content Over Background Image) */}
      <section className="relative w-full min-h-[380px] sm:min-h-[430px] md:min-h-[460px] flex items-center overflow-hidden bg-[#0b1f38]">
        {/* Background Slides */}
        {heroSlides.map((s, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-0" : "opacity-0 -z-10"
            }`}
          >
            <img
              src={s.image}
              alt={s.title1}
              className="w-full h-full object-cover object-center sm:object-right scale-105"
            />
            {/* Smooth Left-to-Right Gradient Overlay so text sits cleanly over image */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#eef4fb] via-[#eef4fb]/90 sm:via-[#eef4fb]/80 md:via-[#eef4fb]/65 to-[#0b1f38]/25"></div>
            {/* Extra mobile readability overlay */}
            <div className="absolute inset-0 bg-[#eef4fb]/45 sm:hidden"></div>
          </div>
        ))}

        {/* Hero Content Over Image */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-left space-y-4">
            <span className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-[#134678] text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-blue-100">
              <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse"></span>
              Täglich geprüfte Angebote & Rabattcodes
            </span>
            <h1 className="text-3xl sm:text-5xl font-black leading-[1.1] tracking-tight text-[#0b1f38]">
              {slide.title1} <br />
              {slide.title2} <br />
              <span className="text-[#ff6b00]">{slide.highlight}</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-700 font-medium max-w-md leading-relaxed">
              {slide.desc}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="#top-deals"
                className="inline-flex items-center gap-2 bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
              >
                {slide.cta}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="#gutscheine"
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-[#0b1f38] font-bold text-sm px-5 py-3.5 rounded-xl shadow-sm border border-slate-200/80 transition-all"
              >
                Gutscheine ansehen
              </Link>
            </div>
          </div>

          {/* Floating Orange Discount Badge */}
          <div className="hidden sm:flex flex-col items-center justify-center relative shrink-0 md:mr-6">
            <div className="w-32 h-32 lg:w-36 lg:h-36 rounded-full bg-gradient-to-br from-[#ff7a00] to-[#ff4d00] text-white flex flex-col items-center justify-center shadow-2xl border-[5px] border-white/90 transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <span className="text-xs font-bold uppercase tracking-wider opacity-95">Bis zu</span>
              <span className="text-4xl lg:text-5xl font-black leading-none my-0.5">{slide.badge}</span>
              <span className="text-sm font-bold tracking-wide">sparen</span>
            </div>
          </div>
        </div>

        {/* Left / Right Hero Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          aria-label="Previous slide"
          className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#0b1f38] shadow-md items-center justify-center transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          aria-label="Next slide"
          className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#0b1f38] shadow-md items-center justify-center transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* Bottom Carousel Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/75 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index ? "w-7 bg-[#ff6b00]" : "w-2 bg-slate-400 hover:bg-slate-600"
              }`}
            />
          ))}
        </div>
      </section>

      {/* MAIN PAGE CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14 py-10">

        {/* 2. THREE FEATURED CATEGORIES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Fashion",
              sub: "Kleidung · Schuhe · Accessoires",
              link: "Fashion entdecken",
              img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80",
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                </svg>
              ),
            },
            {
              title: "Home & Garden",
              sub: "Möbel · Wohnen · Garten",
              link: "Home & Garden entdecken",
              img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
                </svg>
              ),
            },
            {
              title: "Elektronik",
              sub: "Technik · Smartphones · Zubehör",
              link: "Elektronik entdecken",
              img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
              ),
            },
          ].map((cat, i) => (
            <Link
              key={i}
              href="#"
              className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden flex items-stretch hover:shadow-lg hover:border-[#134678]/30 transition-all duration-300 group"
            >
              <div className="w-[42%] min-h-[148px] overflow-hidden shrink-0 relative">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="w-[58%] p-4 sm:p-5 flex flex-col justify-center items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#134678] group-hover:bg-[#ff6b00] text-white flex items-center justify-center mb-2.5 shadow-sm transition-colors">
                  {cat.icon}
                </div>
                <h3 className="font-extrabold text-base text-[#0b1f38]">{cat.title}</h3>
                <p className="text-[11px] text-slate-500 mt-1 mb-2.5">{cat.sub}</p>
                <span className="text-xs font-bold text-[#134678] group-hover:text-[#ff6b00] flex items-center gap-1 transition-colors">
                  {cat.link} <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </section>

        {/* 3. TOP DEALS DES TAGES */}
        <section id="top-deals">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1f38] flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-orange-100 text-[#ff6b00] flex items-center justify-center">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248z" />
                </svg>
              </span>
              Top Deals des Tages
            </h2>
            <Link href="#" className="text-xs sm:text-sm font-bold text-[#134678] hover:text-[#ff6b00] transition">
              Alle Deals anzeigen →
            </Link>
          </div>

          <div className="relative">
            <button
              onClick={() => scrollDeals("left")}
              aria-label="Scroll left"
              className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-slate-200 rounded-full shadow-md items-center justify-center text-slate-600 hover:text-[#ff6b00] hover:border-[#ff6b00]/40 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <div
              ref={dealsScrollRef}
              className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto pb-2 snap-x"
            >
              {deals.slice(0, 5).map((deal) => (
                <div
                  key={deal.id}
                  className="min-w-[230px] lg:min-w-0 bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 snap-start group"
                >
                  <div>
                    <div className="relative h-40 bg-slate-50 rounded-xl overflow-hidden mb-3.5">
                      {deal.discount_badge && (
                        <span className="absolute top-2.5 left-2.5 z-10 bg-[#ff6b00] text-white text-[11px] font-black px-2.5 py-1 rounded-md shadow-sm">
                          -{String(deal.discount_badge).replace(/[^0-9]/g, "")}%
                        </span>
                      )}
                      <img
                        src={deal.image_url}
                        alt={deal.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="font-bold text-sm text-[#0b1f38] line-clamp-1">{deal.title}</h3>
                    <div className="flex items-baseline gap-2 mt-1.5">
                      {deal.old_price && (
                        <span className="text-xs text-slate-400 line-through font-medium">
                          {formatEuro(deal.old_price)}
                        </span>
                      )}
                      <span className="text-base font-black text-[#ff6b00]">{formatEuro(deal.price)}</span>
                    </div>
                    {/* Crisp SVG Stars */}
                    <div className="flex items-center gap-1 mt-1.5 mb-4">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, s) => (
                          <svg key={s} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">({deal.reviews || 124})</span>
                    </div>
                  </div>
                  <a
                    href={deal.affiliate_url || "#"}
                    target={deal.affiliate_url && deal.affiliate_url !== "#" ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-[#134678] hover:bg-[#0b1f38] text-white text-xs font-bold py-2.5 rounded-xl transition-colors"
                  >
                    Deal ansehen →
                  </a>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollDeals("right")}
              aria-label="Scroll right"
              className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-slate-200 rounded-full shadow-md items-center justify-center text-slate-600 hover:text-[#ff6b00] hover:border-[#ff6b00]/40 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </section>

        {/* 4. BELIEBTE SHOPS */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1f38] flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-blue-100 text-[#134678] flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72" />
                </svg>
              </span>
              Beliebte Shops
            </h2>
            <Link href="#" className="text-xs sm:text-sm font-bold text-[#134678] hover:text-[#ff6b00] transition">
              Alle Shops anzeigen →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {[
              { name: "zalando", style: "text-[#ff6900] font-extrabold text-lg tracking-tight" },
              { name: "ABOUT YOU", style: "bg-[#111] text-white px-2.5 py-1 text-[11px] font-black tracking-tight" },
              { name: "OTTO", style: "text-[#e30613] font-black text-xl tracking-wider" },
              { name: "MediaMarkt", style: "text-[#df0000] font-black italic text-sm" },
              { name: "NIKE", style: "text-slate-900 font-black italic text-xl tracking-tighter" },
              { name: "amazon.de", style: "text-slate-900 font-extrabold text-base tracking-tight" },
              { name: "ebay", style: "text-[#0064d2] font-black text-2xl tracking-tighter" },
            ].map((shop, i) => (
              <Link
                key={i}
                href="#"
                className="bg-white h-16 rounded-xl border border-slate-200/80 flex items-center justify-center shadow-sm hover:shadow-md hover:border-[#ff6b00]/50 hover:-translate-y-0.5 transition-all"
              >
                <span className={shop.style}>{shop.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. AKTUELLE GUTSCHEINE (Ticket Style) */}
        <section id="gutscheine">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1f38] flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-blue-100 text-[#134678] flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
                </svg>
              </span>
              Aktuelle Gutscheine
            </h2>
            <Link href="#" className="text-xs sm:text-sm font-bold text-[#134678] hover:text-[#ff6b00] transition">
              Alle Gutscheine anzeigen →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vouchers.map((v, i) => (
              <div
                key={i}
                className="relative bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Ticket Side Cutouts */}
                <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-[#f3f6fa] border border-slate-200 rounded-full"></span>
                <span className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-[#f3f6fa] border border-slate-200 rounded-full"></span>

                <div className="flex items-center gap-4 mb-5">
                  <div className="w-24 h-14 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center shrink-0 px-2">
                    <span className={v.shopClass}>{v.shop}</span>
                  </div>
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mb-1">
                      Geprüft
                    </span>
                    <h3 className="font-extrabold text-lg text-[#0b1f38] leading-tight">{v.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{v.sub}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-dashed border-slate-200">
                  <button
                    onClick={() => handleCopyCode(v.code)}
                    className="border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-orange-50 hover:border-[#ff6b00] px-3 py-2 rounded-lg text-xs font-mono font-bold text-[#0b1f38] transition"
                  >
                    {copiedCode === v.code ? "Kopiert ✓" : v.code}
                  </button>
                  <button
                    onClick={() => handleCopyCode(v.code)}
                    className="flex-1 bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-colors"
                  >
                    {v.btnText} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. DEALS NACH KATEGORIE */}
        <section>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1f38] mb-5 flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-blue-100 text-[#134678] flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </span>
            Deals nach Kategorie
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Fashion Deals",
                sub: "Top Marken. Bis zu 70 % sparen.",
                img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=500&q=80",
              },
              {
                title: "Home & Garden Deals",
                sub: "Wohnen. Leben. Sparen.",
                img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=80",
              },
              {
                title: "Elektronik Deals",
                sub: "Technik zum Bestpreis.",
                img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=500&q=80",
              },
            ].map((item, i) => (
              <Link
                key={i}
                href="#"
                className="bg-gradient-to-r from-[#eaf2fa] to-white rounded-2xl overflow-hidden flex items-center border border-blue-100/90 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-32 h-32 overflow-hidden shrink-0">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-extrabold text-base text-[#0b1f38]">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 mb-3">{item.sub}</p>
                  <span className="text-xs font-bold text-[#134678] group-hover:text-[#ff6b00] transition">
                    Jetzt entdecken →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 7. WARUM BEI GUTSCHIFY SPAREN? */}
        <section className="bg-gradient-to-br from-[#eaf2fa] to-[#f7fafe] rounded-2xl p-7 sm:p-9 border border-blue-100 shadow-sm">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0b1f38] mb-7">
            Warum bei Gutschify sparen?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                title: "Aktuelle Angebote",
                desc: "Regelmäßig neue Deals aus deinen Lieblingsshops.",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0c1.1.128 1.907 1.077 1.907 2.185z" />
                  </svg>
                ),
              },
              {
                title: "Klare Angebote",
                desc: "Rabatt, Mindestbestellwert und Bedingungen transparent.",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: "Top Shops",
                desc: "Entdecke Angebote beliebter Online-Shops in Deutschland.",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ),
              },
              {
                title: "Einfach sparen",
                desc: "Gutschein mit einem Klick kopieren und direkt sparen.",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                ),
              },
            ].map((feat, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#134678] text-white flex items-center justify-center shrink-0 shadow-sm">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0b1f38]">{feat.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}