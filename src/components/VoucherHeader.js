"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// ==========================================
// APNA LOGO URL YAHAN PASTE KAREIN
// Local file (public/logo.png) ke liye leading "/" zaroori hai: "/logo.png"
// ==========================================
const LOGO_URL = "/logo.png";

export default function VoucherHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/gutscheine/geschaeft?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
  };

  const navLinks = [
    { label: "Sonder Angebote", href: "/gutscheine/sonder-angebote", badge: "HOT" },
    { label: "Geschäft", href: "/gutscheine/geschaeft" },
    { label: "Kategorien", href: "/gutscheine/kategorien" },
    { label: "Magazine", href: "/gutscheine/magazine" },
  ];

  const isActive = (href) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "py-2 bg-[#f4f6f9]/85 backdrop-blur-md" : "py-3 sm:py-4 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* FLOATING DARK PILL NAVBAR */}
        <div
          className={`relative bg-gradient-to-r from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white rounded-2xl border border-white/15 transition-all duration-300 ${
            scrolled
              ? "shadow-2xl shadow-[#0b1f38]/30"
              : "shadow-xl shadow-[#0b1f38]/15"
          }`}
        >
          {/* Subtle Top Orange Highlight Line */}
          <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff6b00] to-transparent opacity-80 rounded-full" />

          <div className="px-4 sm:px-5 h-16 sm:h-[68px] flex items-center justify-between gap-3">
            {/* LEFT: LOGO */}
            <Link
              href="/gutscheine"
              className="flex items-center gap-2.5 shrink-0 group"
              translate="no"
            >
              {LOGO_URL && !logoError ? (
                <img
                  src={LOGO_URL}
                  alt="Gutschify Gutscheine"
                  onError={() => setLogoError(true)}
                  className="h-9 sm:h-10 w-auto max-w-[160px] object-contain group-hover:scale-103 transition-transform"
                />
              ) : (
                <>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#ff4500] flex items-center justify-center text-white font-black text-lg sm:text-xl shadow-md shadow-orange-500/30 group-hover:scale-105 transition-transform">
                    %
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="font-black text-lg sm:text-xl tracking-tight text-white">
                      Gutschify
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#ff6b00] mt-0.5">
                      Gutscheine
                    </span>
                  </div>
                </>
              )}
            </Link>

            {/* CENTER: FROSTED GLASS NAV CAPSULE (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full text-xs xl:text-sm font-bold flex items-center gap-1.5 transition-all ${
                    isActive(item.href)
                      ? "bg-white text-[#0b1f38] shadow-sm"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="bg-gradient-to-r from-[#ff6b00] to-[#ff4500] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* RIGHT: SEARCH + DEALS LINK + MOBILE CONTROLS */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Desktop Pill Search */}
              <form
                onSubmit={handleSearch}
                className="hidden md:flex items-center bg-white/10 hover:bg-white/15 focus-within:bg-white border border-white/15 focus-within:border-[#ff6b00] rounded-full p-1 pl-3.5 w-56 xl:w-72 transition-all group"
              >
                <svg
                  className="w-4 h-4 text-slate-300 group-focus-within:text-slate-400 shrink-0 mr-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Shop oder Code suchen..."
                  className="w-full text-xs sm:text-sm text-white focus:text-[#0b1f38] placeholder:text-slate-300 focus:placeholder:text-slate-400 bg-transparent outline-none font-medium"
                />
                <button
                  type="submit"
                  className="bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition shrink-0 shadow-sm"
                >
                  Finden
                </button>
              </form>

              {/* Link back to Main Products Site */}
              <Link
                href="/"
                className="hidden xl:inline-flex items-center gap-1 text-[11px] font-bold text-slate-200 hover:text-white bg-white/10 hover:bg-[#ff6b00] border border-white/10 px-3 py-2 rounded-full transition shrink-0"
                title="Zur Produkt-Website"
              >
                Deals
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </Link>

              {/* Mobile Search Toggle */}
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setMobileOpen(false);
                }}
                aria-label="Suche öffnen"
                className="md:hidden w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => {
                  setMobileOpen(!mobileOpen);
                  setSearchOpen(false);
                }}
                aria-label="Menü öffnen"
                className="lg:hidden w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#ff4500] flex items-center justify-center text-white shadow-md shadow-orange-500/25 transition"
              >
                {mobileOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* MOBILE EXPANDABLE SEARCH BAR */}
          {searchOpen && (
            <div className="md:hidden px-4 pb-4 border-t border-white/10 pt-3">
              <form onSubmit={handleSearch} className="flex items-center bg-white rounded-xl p-1 pl-3.5">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Marken & Gutscheine suchen..."
                  className="w-full text-sm text-[#0b1f38] bg-transparent outline-none font-medium"
                />
                <button
                  type="submit"
                  className="bg-[#ff6b00] text-white text-xs font-bold px-4 py-2 rounded-lg shrink-0"
                >
                  Suchen
                </button>
              </form>
            </div>
          )}

          {/* MOBILE SLIDE-DOWN MENU */}
          {mobileOpen && (
            <div className="lg:hidden border-t border-white/10 px-4 py-4 space-y-1.5 bg-[#081628] rounded-b-2xl">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition ${
                    isActive(item.href)
                      ? "bg-[#ff6b00] text-white"
                      : "text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="bg-white/20 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}

              <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between px-2">
                <Link
                  href="/"
                  className="text-xs font-bold text-slate-400 hover:text-white transition"
                >
                  ← Zur Produkt-Website
                </Link>
                <Link
                  href="/admin/login"
                  className="text-xs font-bold text-[#ff6b00] hover:underline"
                >
                  Admin
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}