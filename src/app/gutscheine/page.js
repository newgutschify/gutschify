"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import VoucherHeroCarousel from "@/components/VoucherHeroCarousel";

// =========================================================
// PROFESSIONAL INLINE SVG ICON LIBRARY (Zero Emojis)
// =========================================================
const Icons = {
  ShieldCheck: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  Ticket: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
  Store: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72" />
    </svg>
  ),
  Sparkles: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  Star: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  CheckCircle: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Clock: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ThumbUp: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
    </svg>
  ),
  ThumbDown: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 15h2.25m8.024-9.75c.011.05.028.1.052.148.591 1.2.924 2.55.924 3.977a8.96 8.96 0 01-.999 4.125m.023-8.25c-.076-.365.183-.75.575-.75h.908c.889 0 1.713.518 1.972 1.368.339 1.11.521 2.287.521 3.507 0 1.553-.295 3.036-.831 4.398C20.613 14.547 19.833 15 19 15h-1.053c-.472 0-.745-.556-.5-.96a8.95 8.95 0 00.303-.54m.023-8.25H16.48a4.5 4.5 0 01-1.423-.23l-3.114-1.04a4.5 4.5 0 00-1.423-.23H6.504c-.618 0-1.217.247-1.605.729A11.95 11.95 0 002.25 12c0 .434.023.863.068 1.285C2.427 14.306 3.346 15 4.372 15h3.126c.618 0 .991.724.725 1.282A7.471 7.471 0 007.5 19.5a2.25 2.25 0 002.25 2.25.75.75 0 00.75-.75v-.633c0-.573.11-1.14.322-1.672.304-.76.93-1.33 1.653-1.715a9.04 9.04 0 002.86-2.4c.498-.634 1.226-1.08 2.032-1.08h.384" />
    </svg>
  ),
  Copy: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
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
  Mail: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  Tag: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
  ),
};

// Dynamic SVG Resolver for Firebase Categories
function CategorySvgIcon({ slug = "", name = "" }) {
  const key = `${slug} ${name}`.toLowerCase();

  if (key.includes("elektronik") || key.includes("technik") || key.includes("solar") || key.includes("handy")) {
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    );
  }
  if (key.includes("mode") || key.includes("fashion") || key.includes("schuh") || key.includes("kleid")) {
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    );
  }
  if (key.includes("haus") || key.includes("garten") || key.includes("moebel") || key.includes("wohnen")) {
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    );
  }
  if (key.includes("reise") || key.includes("hotel") || key.includes("flug") || key.includes("urlaub")) {
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
      </svg>
    );
  }
  if (key.includes("beauty") || key.includes("parfum") || key.includes("pflege") || key.includes("kosmetik")) {
    return <Icons.Sparkles className="w-6 h-6" />;
  }
  if (key.includes("sport") || key.includes("outdoor") || key.includes("fitness")) {
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
      </svg>
    );
  }
  return <Icons.Tag className="w-6 h-6" />;
}

export default function VoucherHomePage() {
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [activeFilter, setActiveFilter] = useState("all"); // all | code | deal | exclusive
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  // Code Reveal Modal
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [copied, setCopied] = useState(false);

  // Newsletter (Firestore-backed)
  const [email, setEmail] = useState("");
  const [submittingNews, setSubmittingNews] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const vouchersSectionRef = useRef(null);

  // =========================================================
  // 100% LIVE FIREBASE FIRESTORE DATA FETCH
  // =========================================================
  useEffect(() => {
    const loadPortalData = async () => {
      setLoading(true);
      try {
        const [catSnap, storeSnap, voucherSnap] = await Promise.all([
          getDocs(collection(db, "voucher_categories")),
          getDocs(collection(db, "voucher_stores")),
          getDocs(collection(db, "vouchers")),
        ]);

        const catsData = catSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""));

        const storesData = storeSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((s) => s.is_featured !== false)
          .sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0));

        const vouchersData = voucherSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => {
            if ((b.is_featured ? 1 : 0) !== (a.is_featured ? 1 : 0)) {
              return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
            }
            return (b.likes || 0) - (a.likes || 0);
          });

        setCategories(catsData);
        setStores(storesData);
        setVouchers(vouchersData);
      } catch (err) {
        console.error("Firebase fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadPortalData();
  }, []);

  // Featured Spotlight Vouchers (from Firestore)
  const featuredVouchers = vouchers
    .filter((v) => v.is_featured || v.is_exclusive)
    .slice(0, 3);

  // Filtered Main Voucher Feed
  const filteredVouchers = vouchers.filter((v) => {
    if (activeFilter === "code" && v.type !== "code") return false;
    if (activeFilter === "deal" && v.type !== "deal") return false;
    if (activeFilter === "exclusive" && !v.is_exclusive) return false;
    if (activeCategory !== "all" && v.category_slug !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        (v.shop_name || "").toLowerCase().includes(q) ||
        (v.title || "").toLowerCase().includes(q) ||
        (v.code || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Live Firestore Vote Handler
  const handleVote = async (voucher, type) => {
    const newLikes = type === "like" ? (voucher.likes || 0) + 1 : voucher.likes || 0;
    const newDislikes = type === "dislike" ? (voucher.dislikes || 0) + 1 : voucher.dislikes || 0;

    setVouchers((prev) =>
      prev.map((item) =>
        item.id === voucher.id
          ? { ...item, likes: newLikes, dislikes: newDislikes }
          : item
      )
    );

    try {
      await updateDoc(doc(db, "vouchers", voucher.id), {
        likes: newLikes,
        dislikes: newDislikes,
      });
    } catch (err) {
      console.error("Vote update error:", err);
    }
  };

  // Live Firestore Newsletter Subscribe
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmittingNews(true);
    try {
      await addDoc(collection(db, "newsletter_subscribers"), {
        email: email.trim().toLowerCase(),
        created_at: serverTimestamp(),
      });
      setSubscribed(true);
      setEmail("");
    } catch (err) {
      console.error("Newsletter save error:", err);
    } finally {
      setSubmittingNews(false);
    }
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const selectCategoryAndScroll = (slug) => {
    setActiveCategory((prev) => (prev === slug ? "all" : slug));
    vouchersSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory);

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] pb-20">
      {/* 1. PARTICLE HD HERO CAROUSEL */}
      <VoucherHeroCarousel />

      {/* 2. LIVE METRICS & TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-2">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-4 py-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff6b00] flex items-center justify-center shrink-0">
              <Icons.Ticket className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-black text-[#0b1f38] leading-tight">
                {loading ? "—" : vouchers.length} Aktive Codes
              </p>
              <p className="text-[11px] text-slate-500 truncate">Live aus unserer Datenbank</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Icons.Store className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-black text-[#0b1f38] leading-tight">
                {loading ? "—" : stores.length} Partner-Shops
              </p>
              <p className="text-[11px] text-slate-500 truncate">Geprüfte Online-Marken</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Icons.ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-black text-[#0b1f38] leading-tight">
                Täglich verifiziert
              </p>
              <p className="text-[11px] text-slate-500 truncate">Redaktionell getestet</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Icons.Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-black text-[#0b1f38] leading-tight">
                100 % Kostenlos
              </p>
              <p className="text-[11px] text-slate-500 truncate">Ohne Anmeldung nutzbar</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BELIEBTE SHOPS (100% FIREBASE) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-12">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
              Verifizierte Marken
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Beliebte Shops
            </h2>
          </div>
          <Link
            href="/gutscheine/geschaeft"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#ff6b00] hover:text-[#0b1f38] transition"
          >
            Alle Shops
            <Icons.ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-36 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : stores.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Store className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-slate-700">Noch keine Shops in Firebase angelegt.</p>
            <p className="text-xs text-slate-400 mt-1">
              Füge deinen ersten Shop im Admin-Panel hinzu, damit er hier live erscheint.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {stores.slice(0, 12).map((store) => (
              <Link
                key={store.id}
                href={`/gutscheine/${store.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-xl hover:shadow-[#0b1f38]/10 hover:border-[#ff6b00]/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0b1f38] to-[#1a3a63] text-white flex items-center justify-center font-black text-lg shadow-sm mb-3 group-hover:scale-105 transition overflow-hidden border border-slate-100">
                  {store.logo_url ? (
                    <img
                      src={store.logo_url}
                      alt={store.name}
                      className="w-full h-full object-contain p-1.5 bg-white"
                    />
                  ) : (
                    store.name?.slice(0, 2).toUpperCase()
                  )}
                </div>

                <h3 className="font-extrabold text-sm text-[#0b1f38] group-hover:text-[#ff6b00] transition truncate w-full">
                  {store.name}
                </h3>

                <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Icons.Star className="w-3.5 h-3.5 text-amber-400" />
                  <span>{store.rating || 4.8}</span>
                  <span className="text-slate-300">•</span>
                  <span>{store.reviews_count || 0}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. EXKLUSIVE TOP-EMPFEHLUNGEN (ONLY SHOWS WHEN FEATURED VOUCHERS EXIST IN FIREBASE) */}
      {!loading && featuredVouchers.length > 0 && (
        <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-12">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
                Redaktions-Highlights
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
                Exklusive Top-Empfehlungen
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredVouchers.map((v) => (
              <div
                key={v.id}
                className="group bg-gradient-to-br from-[#0b1f38] via-[#112c4e] to-[#0b1f38] text-white rounded-2xl p-5 border border-white/10 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#ff6b00]/20 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 bg-white/10 text-orange-300 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                      <Icons.Sparkles className="w-3 h-3" />
                      {v.is_exclusive ? "Exklusiv" : "Top Deal"}
                    </span>
                    <span className="text-2xl font-black text-[#ff6b00] leading-none">
                      {v.discount_value}
                    </span>
                  </div>

                  <Link
                    href={`/gutscheine/${v.shop_slug}`}
                    className="text-xs font-bold text-slate-300 hover:text-white transition"
                  >
                    {v.shop_name}
                  </Link>

                  <h3 className="text-base font-extrabold leading-snug mt-1 text-white">
                    {v.title}
                  </h3>
                </div>

                <button
                  onClick={() => {
                    setSelectedVoucher(v);
                    setCopied(false);
                  }}
                  className="mt-5 w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-extrabold text-xs py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition"
                >
                  <span>{v.type === "code" ? "Code anzeigen" : "Angebot sichern"}</span>
                  <Icons.ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. AKTUELLE GUTSCHEINE & RABATTCODES FEED (100% FIREBASE) */}
      <section ref={vouchersSectionRef} className="max-w-7xl mx-auto px-3 sm:px-6 mt-12 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
              Täglich aktualisiert
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Aktuelle Gutscheine & Rabattcodes
            </h2>
          </div>

          {/* Search + Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <Icons.Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Shop oder Code filtern..."
                className="w-full sm:w-56 bg-white border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs sm:text-sm outline-none focus:border-[#ff6b00] transition"
              />
            </div>

            {[
              { id: "all", label: "Alle" },
              { id: "code", label: "Gutscheincodes" },
              { id: "deal", label: "Angebote" },
              { id: "exclusive", label: "Exklusiv" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeFilter === tab.id
                    ? "bg-[#0b1f38] text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[#ff6b00]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Filter Pill */}
        {activeCategoryObj && (
          <div className="mb-4 flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Aktive Kategorie:</span>
            <button
              onClick={() => setActiveCategory("all")}
              className="inline-flex items-center gap-1.5 bg-[#ff6b00]/10 text-[#ff6b00] text-xs font-bold px-3 py-1 rounded-full hover:bg-[#ff6b00]/20 transition"
            >
              <span>{activeCategoryObj.name}</span>
              <Icons.Close className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Voucher Ticket Cards */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-36 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : filteredVouchers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Ticket className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-700">
              {vouchers.length === 0
                ? "Noch keine Gutscheine in Firebase veröffentlicht."
                : "Keine passenden Gutscheine für deine Filter gefunden."}
            </p>
            {vouchers.length > 0 && (
              <button
                onClick={() => {
                  setActiveFilter("all");
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs font-bold text-[#ff6b00] hover:underline"
              >
                Filter zurücksetzen
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredVouchers.map((v) => {
              const isOpen = expandedId === v.id;
              return (
                <div
                  key={v.id}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#ff6b00]/60 shadow-xs hover:shadow-xl hover:shadow-[#0b1f38]/10 transition-all duration-300 overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row items-stretch">
                    {/* LEFT TICKET STUB */}
                    <div className="md:w-44 shrink-0 bg-gradient-to-br from-[#0b1f38] via-[#122e52] to-[#0b1f38] text-white p-5 flex md:flex-col items-center justify-between md:justify-center text-center relative">
                      <span className="hidden md:block absolute -right-2.5 top-1/4 w-5 h-5 rounded-full bg-[#f4f6fa]" />
                      <span className="hidden md:block absolute -right-2.5 bottom-1/4 w-5 h-5 rounded-full bg-[#f4f6fa]" />

                      <div>
                        <span className="block text-3xl sm:text-4xl font-black tracking-tight text-[#ff6b00] leading-none">
                          {v.discount_value}
                        </span>
                        <span className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-300 mt-1.5">
                          {v.discount_label || "Gutschein"}
                        </span>
                      </div>

                      <Link
                        href={`/gutscheine/${v.shop_slug}`}
                        className="md:mt-3 text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition"
                      >
                        {v.shop_name}
                      </Link>
                    </div>

                    {/* CENTER DETAILS */}
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {v.is_exclusive && (
                            <span className="inline-flex items-center gap-1 bg-orange-100 text-[#ff6b00] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                              <Icons.Sparkles className="w-3 h-3" />
                              Exklusiv
                            </span>
                          )}
                          {v.is_verified !== false && (
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                              <Icons.CheckCircle className="w-3.5 h-3.5" />
                              Geprüft
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-semibold">
                            <Icons.Clock className="w-3.5 h-3.5" />
                            Gültig bis {v.valid_until || "Auf Widerruf"}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] transition leading-snug">
                          {v.title}
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => setExpandedId(isOpen ? null : v.id)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#0b1f38] transition"
                        >
                          <span>{isOpen ? "Details ausblenden" : "Bedingungen & Details"}</span>
                          <Icons.ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {/* Live Firestore Feedback */}
                        <div className="flex items-center gap-2 text-xs font-bold">
                          <span className="text-slate-400 font-medium hidden sm:inline">
                            Funktioniert?
                          </span>
                          <button
                            onClick={() => handleVote(v, "like")}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-600 transition"
                          >
                            <Icons.ThumbUp className="w-3.5 h-3.5" />
                            <span>{v.likes || 0}</span>
                          </button>
                          <button
                            onClick={() => handleVote(v, "dislike")}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-500 transition"
                          >
                            <Icons.ThumbDown className="w-3.5 h-3.5" />
                            <span>{v.dislikes || 0}</span>
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="mt-3 bg-slate-50 rounded-xl p-3.5 text-xs text-slate-600 border border-slate-200/70 leading-relaxed">
                          {v.details || "Direkt im Online-Shop im Warenkorb einlösbar."}
                        </div>
                      )}
                    </div>

                    {/* RIGHT CTA */}
                    <div className="md:w-56 shrink-0 p-5 pt-0 md:pt-5 flex flex-col justify-center items-stretch md:border-l md:border-dashed md:border-slate-200">
                      <button
                        onClick={() => {
                          setSelectedVoucher(v);
                          setCopied(false);
                        }}
                        className="bg-gradient-to-r from-[#ff6b00] to-[#ff852d] hover:from-[#e66000] hover:to-[#ff6b00] text-white font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md shadow-orange-500/20 inline-flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5 active:scale-95"
                      >
                        <span>{v.type === "code" ? "Code anzeigen" : "Zum Angebot"}</span>
                        <Icons.ArrowRight className="w-4 h-4" />
                      </button>

                      {v.type === "code" && v.code && (
                        <span className="text-center font-mono text-[11px] font-bold text-slate-400 mt-2 tracking-widest">
                          {v.code.slice(0, 3)}•••••
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 6. BELIEBTE KATEGORIEN (100% FIREBASE + SMART SVG ICONS) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-14">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
              Nach Themen filtern
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Beliebte Kategorien
            </h2>
          </div>
          <Link
            href="/gutscheine/kategorien"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#ff6b00] hover:text-[#0b1f38] transition"
          >
            Alle Kategorien
            <Icons.ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-24 bg-white rounded-2xl border border-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Tag className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-slate-700">Noch keine Kategorien angelegt.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  onClick={() => selectCategoryAndScroll(cat.slug)}
                  className={`text-left group bg-white rounded-2xl p-5 border transition-all duration-300 flex items-center gap-4 hover:-translate-y-1 hover:shadow-lg ${
                    isSelected
                      ? "border-[#ff6b00] ring-2 ring-[#ff6b00]/20"
                      : "border-slate-200/80 hover:border-[#ff6b00]/50"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0b1f38] group-hover:bg-[#ff6b00] text-white flex items-center justify-center shadow-sm shrink-0 transition-colors duration-300">
                    <CategorySvgIcon slug={cat.slug} name={cat.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-sm sm:text-base text-[#0b1f38] group-hover:text-[#ff6b00] transition truncate">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {cat.description || "Aktuelle Gutscheine & Rabattcodes"}
                    </p>
                  </div>
                  <Icons.ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#ff6b00] group-hover:translate-x-0.5 transition shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 7. SO FUNKTIONIERT GUTSCHIFY (3-STEP AUTHORITY SECTION) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-14">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#ff6b00]">
              Einfach & Transparent
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-1">
              In 3 Schritten bei jedem Einkauf sparen
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: <Icons.Search className="w-6 h-6" />,
                title: "Shop oder Kategorie wählen",
                desc: "Finde deinen Wunsch-Shop in unserer täglich geprüften Übersicht.",
              },
              {
                step: "02",
                icon: <Icons.Copy className="w-6 h-6" />,
                title: "Gutscheincode kopieren",
                desc: "Klicke auf Code anzeigen und kopiere den Rabattcode mit einem Klick.",
              },
              {
                step: "03",
                icon: <Icons.ShieldCheck className="w-6 h-6" />,
                title: "Im Warenkorb einlösen",
                desc: "Füge den Code an der Kasse ein und profitiere sofort vom Rabatt.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-[#f8fafc] rounded-2xl p-6 border border-slate-200/70"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#0b1f38] text-[#ff6b00] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-200">{item.step}</span>
                </div>
                <h3 className="font-extrabold text-base text-[#0b1f38]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DEAL-ALARM NEWSLETTER (SAVES TO FIREBASE FIRESTORE) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-14">
        <div className="relative bg-gradient-to-r from-[#0b1f38] via-[#133259] to-[#0b1f38] rounded-3xl p-6 sm:p-10 text-white overflow-hidden shadow-xl">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#ff6b00]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left max-w-xl">
              <span className="inline-flex items-center gap-1.5 bg-[#ff6b00] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                <Icons.Mail className="w-3.5 h-3.5" />
                Kostenloser Deal-Alarm
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black leading-tight">
                Keine exklusiven Rabattcodes mehr verpassen
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2">
                Erhalte jede Woche die besten geprüften Gutscheine für Deutschland direkt in dein Postfach.
              </p>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold text-sm px-6 py-4 rounded-2xl">
                <Icons.CheckCircle className="w-5 h-5 shrink-0" />
                <span>Perfekt! Du bist für den Deal-Alarm angemeldet.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-white/10 p-2 rounded-2xl border border-white/15 backdrop-blur-md"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Deine E-Mail-Adresse..."
                  className="bg-white text-[#0b1f38] placeholder:text-slate-400 text-sm font-medium px-4 py-3 rounded-xl outline-none min-w-[240px]"
                />
                <button
                  type="submit"
                  disabled={submittingNews}
                  className="bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-sm px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition shrink-0 shadow-lg shadow-orange-500/25 disabled:opacity-50"
                >
                  <span>{submittingNews ? "Speichert..." : "Jetzt sichern"}</span>
                  <Icons.ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 9. CODE REVEAL MODAL */}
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