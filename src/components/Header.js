"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const DEFAULT_CATEGORIES = [
  { id: 1, name: "Fashion & Schuhe", slug: "fashion" },
  { id: 2, name: "Home & Garden", slug: "home-garden" },
  { id: 3, name: "Elektronik & Technik", slug: "elektronik" },
  { id: 4, name: "Powerstations & Solar", slug: "allpowers" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const headerRef = useRef(null);

  // Supabase se live categories fetch karein
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error } = await supabase
          .from("categories")
          .select("id, name, slug")
          .order("name", { ascending: true });

        if (!error && data && data.length > 0) {
          setCategories(data);
        }
      } catch (err) {
        // Agar table abhi nahi bani toh default categories hi chalengi
      }
    };
    fetchCategories();
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/gutscheine")) {
  return null;
}

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/deals?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const isActive = (path) => pathname === path || pathname?.startsWith(path + "/");

  return (
    <header ref={headerRef} className="w-full font-sans sticky top-0 z-40 shadow-md">
      
      {/* 1. TOP THIN BAR */}
      <div className="bg-[#081628] text-gray-300 text-[11px] sm:text-xs py-1.5 px-4 sm:px-8 hidden sm:flex justify-between items-center border-b border-white/5">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-[#ff6b00] font-bold">DE</span>
            <span>Günstige Angebote entdecken – Gutscheine & Deals für Deutschland</span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link href="/shops" className="hover:text-white transition">Top Shops</Link>
            <Link href="/deals" className="hover:text-white transition">Beliebte Deals</Link>
            <Link href="/#newsletter" className="hover:text-white transition">Newsletter</Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN MIDDLE BAR */}
      <div className="bg-[#0b1f38] py-3.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap items-center justify-between gap-4 md:gap-8">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group" translate="no">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#ff6b00] to-[#ff4500] flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-105 transition-transform">
              %
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-white">Gutschify</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menü öffnen"
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl w-full order-3 md:order-none">
            <div className="flex w-full h-11 shadow-sm">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Was möchtest du heute günstig kaufen? (z.B. Nike, Allpowers, TV...)"
                className="flex-1 px-4 text-sm text-gray-900 bg-white rounded-l-lg outline-none focus:ring-2 focus:ring-inset focus:ring-[#ff6b00]"
              />
              <button
                type="submit"
                aria-label="Suchen"
                className="bg-[#ff6b00] hover:bg-[#e66000] text-white px-6 h-full rounded-r-lg flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>

          {/* Right Quick Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/gutscheine"
              className="text-xs font-bold bg-white/10 hover:bg-[#ff6b00] text-white px-4 py-2.5 rounded-lg transition-colors"
            >
              Top Gutscheine
            </Link>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM NAVIGATION BAR (Desktop) */}
      <div className="bg-[#0b1f38] border-t border-white/10 px-4 sm:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-12">
          
          <nav className="flex items-center gap-7 text-sm font-semibold text-white">
            
            {/* DYNAMIC KATEGORIEN DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => toggleMenu("kategorien")}
                className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                  isActive("/kategorien") || openMenu === "kategorien" ? "text-[#ff6b00]" : ""
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span>Kategorien</span>
                <svg className={`w-3.5 h-3.5 transition-transform ${openMenu === "kategorien" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openMenu === "kategorien" && (
                <div className="absolute left-0 top-full mt-1 w-64 bg-white text-[#0b1f38] rounded-xl shadow-2xl border border-slate-200 py-2 z-50">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id || cat.slug}
                      href={`/kategorien?cat=${cat.slug}`}
                      className="block px-4 py-2.5 text-sm font-semibold hover:bg-orange-50 hover:text-[#ff6b00] transition"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <Link
                      href="/kategorien"
                      className="block px-4 py-2 text-xs font-extrabold text-[#134678] hover:text-[#ff6b00]"
                    >
                      Alle Kategorien anzeigen →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/shops"
              className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                isActive("/shops") ? "text-[#ff6b00] border-b-2 border-[#ff6b00]" : ""
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Shops
            </Link>

            <Link
              href="/gutscheine"
              className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                isActive("/gutscheine") ? "text-[#ff6b00] border-b-2 border-[#ff6b00]" : ""
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Gutscheine
            </Link>

            <Link
              href="/deals"
              className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                isActive("/deals") ? "text-[#ff6b00] border-b-2 border-[#ff6b00]" : ""
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Deals
            </Link>

            {/* RATGEBER DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => toggleMenu("ratgeber")}
                className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                  isActive("/ratgeber") || openMenu === "ratgeber" ? "text-[#ff6b00]" : ""
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Ratgeber</span>
                <svg className={`w-3.5 h-3.5 transition-transform ${openMenu === "ratgeber" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openMenu === "ratgeber" && (
                <div className="absolute left-0 top-full mt-1 w-56 bg-white text-[#0b1f38] rounded-xl shadow-2xl border border-slate-200 py-2 z-50">
                  <Link href="/ratgeber" className="block px-4 py-2.5 text-sm font-semibold hover:bg-orange-50 hover:text-[#ff6b00]">
                    Alle Ratgeber & Blogs
                  </Link>
                  <Link href="/ratgeber?cat=tech" className="block px-4 py-2.5 text-sm font-semibold hover:bg-orange-50 hover:text-[#ff6b00]">
                    Technik & Kaufberatung
                  </Link>
                  <Link href="/ratgeber?cat=sparen" className="block px-4 py-2.5 text-sm font-semibold hover:bg-orange-50 hover:text-[#ff6b00]">
                    Spar-Tipps & Guides
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Right Nav Items */}
          <div className="flex items-center gap-6 text-sm font-semibold text-white">
            <Link
              href="/wunschliste"
              className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                isActive("/wunschliste") ? "text-[#ff6b00]" : ""
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Wunschliste
            </Link>

            <div className="relative">
              <button
                onClick={() => toggleMenu("bereich")}
                className={`flex items-center gap-1.5 py-3 hover:text-[#ff6b00] transition ${
                  isActive("/mein-bereich") || openMenu === "bereich" ? "text-[#ff6b00]" : ""
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Mein Bereich</span>
                <svg className={`w-3.5 h-3.5 transition-transform ${openMenu === "bereich" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openMenu === "bereich" && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-white text-[#0b1f38] rounded-xl shadow-2xl border border-slate-200 py-2 z-50">
                  <Link href="/mein-bereich" className="block px-4 py-2.5 text-sm font-semibold hover:bg-orange-50 hover:text-[#ff6b00]">
                    Profil & Übersicht
                  </Link>
                  <Link href="/wunschliste" className="block px-4 py-2.5 text-sm font-semibold hover:bg-orange-50 hover:text-[#ff6b00]">
                    Gespeicherte Deals
                  </Link>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <Link href="/admin/login" className="block px-4 py-2 text-xs font-bold text-slate-500 hover:text-[#ff6b00]">
                      Admin Portal →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#081628] border-t border-white/10 px-4 py-4 space-y-1 text-sm font-semibold text-white">
          {[
            { label: "Kategorien", href: "/kategorien" },
            { label: "Shops", href: "/shops" },
            { label: "Gutscheine", href: "/gutscheine" },
            { label: "Deals", href: "/deals" },
            { label: "Ratgeber", href: "/ratgeber" },
            { label: "Wunschliste", href: "/wunschliste" },
            { label: "Mein Bereich", href: "/mein-bereich" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className={`block px-3 py-2.5 rounded-lg transition ${
                isActive(item.href) ? "bg-[#ff6b00] text-white" : "hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}