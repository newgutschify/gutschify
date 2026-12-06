"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const FALLBACK_PRODUCTS = [
  {
    id: "p1",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Kopfhörer – Schwarz",
    brand: "Sony",
    shop: "MediaMarkt",
    category: "Elektronik",
    price: 279.0,
    old_price: 419.0,
    discount_badge: "33",
    rating: 4.9,
    reviews: 512,
    free_shipping: true,
    in_stock: true,
    badge_text: "Bestpreis",
    description: "Branchenführendes Noise Cancelling mit 8 Mikrofonen, bis zu 30 Stunden Akkulaufzeit und Multipoint-Bluetooth.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p2",
    title: "Samsung Crystal UHD 4K Smart TV 55 Zoll (138 cm) HDR10+",
    brand: "Samsung",
    shop: "Amazon.de",
    category: "Elektronik",
    price: 489.0,
    old_price: 699.0,
    discount_badge: "30",
    rating: 4.6,
    reviews: 402,
    free_shipping: true,
    in_stock: true,
    badge_text: "Top Deal",
    description: "PurColor Technologie für lebendige Farben, Crystal Prozessor 4K und Gaming Hub integriert.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p3",
    title: "Nike Air Max 90 Essential Herren Sneaker – Limited Edition",
    brand: "Nike",
    shop: "Zalando",
    category: "Fashion",
    price: 64.99,
    old_price: 129.99,
    discount_badge: "50",
    rating: 4.8,
    reviews: 328,
    free_shipping: true,
    in_stock: true,
    badge_text: "Bestseller",
    description: "Ikonisches Max Air-Element in der Ferse für erstklassige Dämpfung und ganztägigen Tragekomfort.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p4",
    title: "Dyson V11 Absolute Akku-Staubsauger inkl. 7 Zubehörteile",
    brand: "Dyson",
    shop: "OTTO",
    category: "Home & Garden",
    price: 249.0,
    old_price: 449.0,
    discount_badge: "45",
    rating: 4.8,
    reviews: 275,
    free_shipping: true,
    in_stock: true,
    badge_text: "Preistipp",
    description: "Bis zu 60 Minuten Laufzeit, LCD-Display mit Echtzeit-Leistungsanzeige und Motorbar-Bodendüse.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p5",
    title: "Philips Airfryer XXL Heißluftfritteuse 7,2L Rapid Air",
    brand: "Philips",
    shop: "Amazon.de",
    category: "Home & Garden",
    price: 96.99,
    old_price: 149.99,
    discount_badge: "35",
    rating: 4.7,
    reviews: 241,
    free_shipping: true,
    in_stock: true,
    badge_text: null,
    description: "Knusprige Ergebnisse mit bis zu 90 % weniger Fett. Ideal für Familien bis 6 Portionen.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p6",
    title: "DeLonghi Magnifica S Kaffeevollautomat mit Milchaufschäumer",
    brand: "DeLonghi",
    shop: "MediaMarkt",
    category: "Home & Garden",
    price: 299.0,
    old_price: 499.0,
    discount_badge: "40",
    rating: 4.9,
    reviews: 190,
    free_shipping: true,
    in_stock: true,
    badge_text: "Bestpreis",
    description: "13-stufiges Kegelmahlwerk, Direktwahltasten für Espresso & Kaffee, einfache Reinigung.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p7",
    title: "Allpowers R600 Tragbare Powerstation 600W LiFePO4 Solar",
    brand: "Allpowers",
    shop: "Allpowers.de",
    category: "Elektronik",
    price: 239.0,
    old_price: 399.0,
    discount_badge: "40",
    rating: 4.9,
    reviews: 184,
    free_shipping: true,
    in_stock: true,
    badge_text: "Exklusiv",
    description: "Schnellladung in 1 Stunde, 3500+ Ladezyklen, App-Steuerung und integrierte USV-Funktion.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p8",
    title: "Zalando Essentials Übergangsjacke Herren – Wasserabweisend",
    brand: "Zalando",
    shop: "Zalando",
    category: "Fashion",
    price: 59.99,
    old_price: 119.99,
    discount_badge: "50",
    rating: 4.5,
    reviews: 97,
    free_shipping: false,
    in_stock: true,
    badge_text: null,
    description: "Leicht gefüttert, winddicht und modern geschnitten – perfekt für Herbst und Winter.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "p9",
    title: "Skandi 3-Sitzer Stoffsofa mit Massivholzfüßen – Beige",
    brand: "OTTO",
    shop: "OTTO",
    category: "Home & Garden",
    price: 549.0,
    old_price: 899.0,
    discount_badge: "39",
    rating: 4.4,
    reviews: 64,
    free_shipping: true,
    in_stock: true,
    badge_text: "Top Deal",
    description: "Hochwertiger Strukturstoff, bequeme Federkernpolsterung und zeitloses skandinavisches Design.",
    affiliate_url: "#",
    image_url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
  },
];

const FEATURED_SHOPS = [
  { name: "Allpowers", slug: "allpowers", count: "4 Codes" },
  { name: "Zalando", slug: "zalando", count: "12 Codes" },
  { name: "OTTO", slug: "otto", count: "9 Codes" },
  { name: "MediaMarkt", slug: "mediamarkt", count: "7 Codes" },
  { name: "Nike", slug: "nike", count: "6 Codes" },
  { name: "Amazon.de", slug: "amazon", count: "15 Deals" },
];

export default function ShopsPage() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minDiscount, setMinDiscount] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [freeShippingOnly, setFreeShippingOnly] = useState(false);

  // UI States
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Accordion state for sidebar sections
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    discount: true,
    brand: true,
    rating: false,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && data && data.length > 0) {
          const normalized = data.map((item) => ({
            ...item,
            shop: item.brand || "Partner-Shop",
            free_shipping: true,
            in_stock: true,
          }));
          setProducts([...normalized, ...FALLBACK_PRODUCTS]);
        }
      } catch {
        // fallback already loaded
      }
      setLoading(false);
    };
    fetchProducts();

    try {
      const saved = JSON.parse(localStorage.getItem("gutschify_wishlist") || "[]");
      setWishlist(saved);
    } catch {
      setWishlist([]);
    }
  }, []);

  const allCategories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const allBrands = useMemo(
    () => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(),
    [products]
  );

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      const updated = exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
      localStorage.setItem("gutschify_wishlist", JSON.stringify(updated));
      return updated;
    });
  };

  const resetAllFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(1000);
    setMinDiscount(0);
    setMinRating(0);
    setFreeShippingOnly(false);
    setSortBy("popular");
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          !searchTerm.trim() ||
          p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
          selectedCategories.length === 0 || selectedCategories.includes(p.category);

        const matchesBrand =
          selectedBrands.length === 0 || selectedBrands.includes(p.brand);

        const priceNum = Number(p.price) || 0;
        const matchesPrice = priceNum >= minPrice && priceNum <= maxPrice;

        const discountNum =
          Number(String(p.discount_badge || "0").replace(/[^0-9]/g, "")) || 0;
        const matchesDiscount = discountNum >= minDiscount;

        const ratingNum = Number(p.rating) || 4.5;
        const matchesRating = ratingNum >= minRating;

        const matchesShipping = !freeShippingOnly || p.free_shipping !== false;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesBrand &&
          matchesPrice &&
          matchesDiscount &&
          matchesRating &&
          matchesShipping
        );
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return (Number(a.price) || 0) - (Number(b.price) || 0);
        if (sortBy === "price-desc") return (Number(b.price) || 0) - (Number(a.price) || 0);
        if (sortBy === "discount") {
          const dA = Number(String(a.discount_badge || "0").replace(/[^0-9]/g, "")) || 0;
          const dB = Number(String(b.discount_badge || "0").replace(/[^0-9]/g, "")) || 0;
          return dB - dA;
        }
        if (sortBy === "rating") return (Number(b.rating) || 0) - (Number(a.rating) || 0);
        return (b.reviews || 0) - (a.reviews || 0);
      });
  }, [
    products,
    searchTerm,
    selectedCategories,
    selectedBrands,
    minPrice,
    maxPrice,
    minDiscount,
    minRating,
    freeShippingOnly,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    (minPrice > 0 || maxPrice < 1000 ? 1 : 0) +
    (minDiscount > 0 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (freeShippingOnly ? 1 : 0) +
    (searchTerm.trim() ? 1 : 0);

  const formatEuro = (val) => {
    const num = Number(val);
    if (isNaN(num)) return "0,00 €";
    return num.toFixed(2).replace(".", ",") + " €";
  };

  const renderFilterContent = () => (
    <div className="divide-y divide-slate-100">
      {/* Header */}
      <div className="pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-[#0b1f38]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
          <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#0b1f38]">
            Filter
          </h2>
          {activeFilterCount > 0 && (
            <span className="bg-[#ff6b00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={resetAllFilters}
            className="text-xs font-bold text-[#ff6b00] hover:underline"
          >
            Alle löschen
          </button>
        )}
      </div>

      {/* Search */}
      <div className="py-4">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Suche in Ergebnissen..."
            className="w-full pl-9 pr-3 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg outline-none focus:bg-white focus:border-[#ff6b00] transition"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Free Shipping Toggle */}
      <div className="py-4 flex items-center justify-between">
        <span className="text-xs font-bold text-[#0b1f38]">Kostenloser Versand</span>
        <button
          type="button"
          onClick={() => setFreeShippingOnly(!freeShippingOnly)}
          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
            freeShippingOnly ? "bg-[#ff6b00]" : "bg-slate-200"
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
              freeShippingOnly ? "translate-x-4.5" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Categories Accordion */}
      <div className="py-4">
        <button
          onClick={() => toggleSection("category")}
          className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-3"
        >
          <span>Kategorien</span>
          <svg
            className={`w-4 h-4 transition-transform ${openSections.category ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.category && (
          <div className="space-y-2">
            {allCategories.map((cat) => (
              <label key={cat} className="flex items-center justify-between cursor-pointer group py-0.5">
                <span className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 group-hover:text-[#0b1f38]">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="w-4 h-4 rounded border-slate-300 accent-[#ff6b00]"
                  />
                  {cat}
                </span>
                <span className="text-[11px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded font-semibold">
                  {products.filter((p) => p.category === cat).length}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Accordion */}
      <div className="py-4">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-3"
        >
          <span>Preisspanne</span>
          <svg
            className={`w-4 h-4 transition-transform ${openSections.price ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.price && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400">Min (€)</span>
                <input
                  type="number"
                  min="0"
                  max={maxPrice}
                  value={minPrice}
                  onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                  className="w-full mt-0.5 px-2.5 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-[#ff6b00]"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400">Max (€)</span>
                <input
                  type="number"
                  min={minPrice}
                  max="2000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value) || 1000)}
                  className="w-full mt-0.5 px-2.5 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-[#ff6b00]"
                />
              </div>
            </div>
            <input
              type="range"
              min="20"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#ff6b00] cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Discount Accordion */}
      <div className="py-4">
        <button
          onClick={() => toggleSection("discount")}
          className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-3"
        >
          <span>Rabatt</span>
          <svg
            className={`w-4 h-4 transition-transform ${openSections.discount ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.discount && (
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: "Alle", val: 0 },
              { label: "≥ 20%", val: 20 },
              { label: "≥ 35%", val: 35 },
              { label: "≥ 50%", val: 50 },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => setMinDiscount(opt.val)}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-bold border transition ${
                  minDiscount === opt.val
                    ? "bg-[#0b1f38] text-white border-[#0b1f38]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#ff6b00]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Brands Accordion */}
      <div className="py-4">
        <button
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-3"
        >
          <span>Marken</span>
          <svg
            className={`w-4 h-4 transition-transform ${openSections.brand ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.brand && (
          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {allBrands.map((brand) => (
              <label key={brand} className="flex items-center justify-between cursor-pointer group py-0.5">
                <span className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 group-hover:text-[#0b1f38]">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-4 h-4 rounded border-slate-300 accent-[#ff6b00]"
                  />
                  {brand}
                </span>
                <span className="text-[11px] text-slate-400">
                  {products.filter((p) => p.brand === brand).length}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating Accordion */}
      <div className="pt-4">
        <button
          onClick={() => toggleSection("rating")}
          className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-3"
        >
          <span>Kundenbewertung</span>
          <svg
            className={`w-4 h-4 transition-transform ${openSections.rating ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {openSections.rating && (
          <div className="space-y-1.5">
            {[
              { label: "Alle", val: 0 },
              { label: "Ab 4,5 ★", val: 4.5 },
              { label: "Ab 4,8 ★", val: 4.8 },
            ].map((r) => (
              <button
                key={r.val}
                onClick={() => setMinRating(r.val)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  minRating === r.val
                    ? "bg-orange-50 text-[#ff6b00] border-[#ff6b00]"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-[#f4f6f9] min-h-screen font-sans text-[#0b1f38] pb-20">
      
      {/* COMPACT ENTERPRISE TOP STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <nav className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-1.5">
                <Link href="/" className="hover:text-[#ff6b00] transition">Startseite</Link>
                <span>/</span>
                <span className="text-[#0b1f38] font-bold">Shops & Produkte</span>
              </nav>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0b1f38] tracking-tight">
                Geprüfte Deals & Partner-Shops
              </h1>
            </div>

            {/* Verified Trust Pill */}
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold px-3.5 py-2 rounded-lg self-start md:self-auto">
              <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Täglich aktualisierte Preise & Gutscheine
            </div>
          </div>

          {/* Partner Shop Quick Bar */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
              Top Shops:
            </span>
            {FEATURED_SHOPS.map((shop) => (
              <Link
                key={shop.slug}
                href={`/gutscheine/${shop.slug}`}
                className="shrink-0 inline-flex items-center gap-2 bg-slate-50 hover:bg-[#0b1f38] hover:text-white border border-slate-200 text-xs font-bold text-[#0b1f38] px-3.5 py-2 rounded-lg transition group"
              >
                <span>{shop.name}</span>
                <span className="text-[10px] font-semibold text-[#ff6b00] bg-orange-50 group-hover:bg-white/15 group-hover:text-orange-300 px-1.5 py-0.5 rounded">
                  {shop.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT FILTER SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5 sticky top-24">
            {renderFilterContent()}
          </aside>

          {/* RIGHT PRODUCTS AREA */}
          <main className="lg:col-span-9 space-y-4">
            
            {/* Toolbar */}
            <div className="bg-white rounded-xl border border-slate-200/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 bg-[#0b1f38] text-white text-xs font-bold px-3.5 py-2 rounded-lg"
                >
                  Filter {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>
                <p className="text-xs sm:text-sm font-bold text-[#0b1f38]">
                  {filteredProducts.length}{" "}
                  <span className="font-medium text-slate-500">Angebote verfügbar</span>
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-bold text-[#0b1f38] bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-[#ff6b00]"
                >
                  <option value="popular">Beliebteste zuerst</option>
                  <option value="discount">Höchster Rabatt (%)</option>
                  <option value="price-asc">Preis: Niedrig → Hoch</option>
                  <option value="price-desc">Preis: Hoch → Niedrig</option>
                  <option value="rating">Beste Bewertung</option>
                </select>

                <div className="hidden sm:flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                  <button
                    onClick={() => setViewMode("grid")}
                    aria-label="Rasteransicht"
                    className={`p-2 transition ${
                      viewMode === "grid" ? "bg-[#0b1f38] text-white" : "text-slate-500 hover:text-[#0b1f38]"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    aria-label="Listenansicht"
                    className={`p-2 transition ${
                      viewMode === "list" ? "bg-[#0b1f38] text-white" : "text-slate-500 hover:text-[#0b1f38]"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* PRODUCTS */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 h-80 animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
                <p className="text-base font-extrabold text-[#0b1f38]">Keine Produkte gefunden</p>
                <p className="text-xs text-slate-500">Passe deine Filter an, um mehr Deals zu sehen.</p>
                <button
                  onClick={resetAllFilters}
                  className="bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition"
                >
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                    : "space-y-3.5"
                }
              >
                {filteredProducts.map((product) => {
                  const isSaved = wishlist.some((w) => w.id === product.id);
                  const discountClean = String(product.discount_badge || "").replace(/[^0-9]/g, "");
                  const savings =
                    product.old_price && Number(product.old_price) > Number(product.price)
                      ? Number(product.old_price) - Number(product.price)
                      : 0;

                  return (
                    <article
                      key={product.id}
                      className={`bg-white rounded-xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all duration-200 overflow-hidden group ${
                        viewMode === "list"
                          ? "flex flex-col sm:flex-row"
                          : "flex flex-col justify-between"
                      }`}
                    >
                      {/* Clean Framed Image Box */}
                      <div
                        onClick={() => setQuickViewProduct(product)}
                        className={`relative bg-[#f8fafc] border-b sm:border-b-0 ${
                          viewMode === "list"
                            ? "sm:w-56 sm:border-r border-slate-100 h-48 sm:h-auto"
                            : "border-slate-100 h-48"
                        } p-3 flex items-center justify-center cursor-pointer overflow-hidden shrink-0`}
                      >
                        {/* Top-Left Badges */}
                        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
                          {discountClean && (
                            <span className="bg-[#ff6b00] text-white text-[11px] font-black px-2 py-0.5 rounded shadow-xs w-fit">
                              -{discountClean}%
                            </span>
                          )}
                          {product.badge_text && (
                            <span className="bg-[#0b1f38] text-white text-[10px] font-bold px-2 py-0.5 rounded w-fit">
                              {product.badge_text}
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product);
                          }}
                          aria-label="Merken"
                          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full border flex items-center justify-center transition ${
                            isSaved
                              ? "bg-[#ff6b00] border-[#ff6b00] text-white"
                              : "bg-white border-slate-200 text-slate-400 hover:text-[#ff6b00] hover:border-[#ff6b00]/40"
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
                          src={product.image_url}
                          alt={product.title}
                          className="w-full h-full object-cover rounded-lg group-hover:scale-103 transition-transform duration-300"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          {/* Brand + Merchant Row */}
                          <div className="flex items-center justify-between text-[11px] mb-1.5">
                            <span className="font-extrabold text-[#134678] uppercase tracking-wide">
                              {product.brand || "Marke"}
                            </span>
                            <span className="text-slate-400 font-medium">
                              bei <strong className="text-slate-600">{product.shop || product.brand}</strong>
                            </span>
                          </div>

                          {/* Title */}
                          <h3
                            onClick={() => setQuickViewProduct(product)}
                            className="font-bold text-sm text-[#0b1f38] hover:text-[#ff6b00] line-clamp-2 leading-snug cursor-pointer transition"
                          >
                            {product.title}
                          </h3>

                          {/* Rating */}
                          <div className="flex items-center gap-1.5 mt-2">
                            <div className="flex text-amber-400">
                              {[...Array(5)].map((_, s) => (
                                <svg key={s} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-xs font-bold text-[#0b1f38]">
                              {product.rating || "4.7"}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              ({product.reviews || 120})
                            </span>
                          </div>

                          {/* Shipping / Stock Meta */}
                          <div className="flex items-center gap-2 mt-2.5 text-[11px] font-semibold">
                            {product.free_shipping !== false ? (
                              <span className="text-emerald-700 flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                Versandkostenfrei
                              </span>
                            ) : (
                              <span className="text-slate-400">zzgl. Versand</span>
                            )}
                          </div>
                        </div>

                        {/* Price & CTA Footer */}
                        <div className="mt-4 pt-3 border-t border-slate-100">
                          <div className="flex items-end justify-between mb-3">
                            <div>
                              <div className="flex items-baseline gap-2">
                                <span className="text-xl font-black text-[#0b1f38] leading-none">
                                  {formatEuro(product.price)}
                                </span>
                                {product.old_price && (
                                  <span className="text-xs text-slate-400 line-through">
                                    {formatEuro(product.old_price)}
                                  </span>
                                )}
                              </div>
                              {savings > 0 && (
                                <p className="text-[11px] font-bold text-emerald-600 mt-1">
                                  Du sparst {formatEuro(savings)}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={product.affiliate_url || "#"}
                              target={product.affiliate_url && product.affiliate_url !== "#" ? "_blank" : "_self"}
                              rel="noopener noreferrer"
                              className="flex-1 text-center bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold py-2.5 px-3 rounded-lg transition-colors shadow-2xs"
                            >
                              Zum Angebot →
                            </a>
                            {product.brand && (
                              <Link
                                href={`/gutscheine/${product.brand.toLowerCase().replace(/\s+/g, "-")}`}
                                className="text-[11px] font-bold text-[#0b1f38] bg-slate-100 hover:bg-[#0b1f38] hover:text-white py-2.5 px-3 rounded-lg transition whitespace-nowrap"
                              >
                                Gutscheine
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* PRODUCT QUICK-VIEW MODAL */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#0b1f38]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-slate-100 text-slate-600 font-bold flex items-center justify-center shadow-sm"
            >
              ✕
            </button>

            <div className="bg-slate-50 p-6 flex items-center justify-center">
              <img
                src={quickViewProduct.image_url}
                alt={quickViewProduct.title}
                className="w-full h-60 object-cover rounded-xl"
              />
            </div>

            <div className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#ff6b00]">
                  {quickViewProduct.brand} • {quickViewProduct.category}
                </span>
                <h3 className="text-lg font-black text-[#0b1f38] leading-snug">
                  {quickViewProduct.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {quickViewProduct.description || "Geprüftes Top-Angebot mit exklusivem Preisvorteil über Gutschify.de."}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-black text-[#0b1f38]">
                    {formatEuro(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.old_price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatEuro(quickViewProduct.old_price)}
                    </span>
                  )}
                </div>
                <a
                  href={quickViewProduct.affiliate_url || "#"}
                  target={quickViewProduct.affiliate_url && quickViewProduct.affiliate_url !== "#" ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm py-3 rounded-xl transition"
                >
                  Jetzt zum {quickViewProduct.shop || quickViewProduct.brand} Deal →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE FILTER DRAWER */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0b1f38]/60 backdrop-blur-xs lg:hidden flex justify-end"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-80 max-w-full bg-white h-full overflow-y-auto p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>
            {renderFilterContent()}
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full mt-5 bg-[#ff6b00] text-white font-bold text-sm py-3 rounded-xl"
            >
              {filteredProducts.length} Angebote anzeigen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}