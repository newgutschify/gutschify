"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const normalizeExternalUrl = (url) => {
  const clean = (url || "").trim();
  if (!clean) return "";
  if (clean === "#") return "#";
  if (/^https?:\/\//i.test(clean)) return clean;
  return `https://${clean}`;
};

const Icons = {
  Star: ({ className = "w-4 h-4" }) => (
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
  Sparkles: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  ChevronDown: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Ticket: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
};

export default function StoreDetailPage() {
  const params = useParams();
  const slug = String(params?.slug || "").toLowerCase();

  const [store, setStore] = useState(null);
  const [vouchers, setVouchers] = useState([]);
  const [relatedStores, setRelatedStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("all"); // all | code | deal
  const [expandedId, setExpandedId] = useState(null);
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const loadStorePage = async () => {
      setLoading(true);
      try {
        const [storeSnap, voucherSnap, allStoresSnap] = await Promise.all([
          getDocs(query(collection(db, "voucher_stores"), where("slug", "==", slug))),
          getDocs(query(collection(db, "vouchers"), where("shop_slug", "==", slug))),
          getDocs(collection(db, "voucher_stores")),
        ]);

        const storeData = storeSnap.docs[0]
          ? { id: storeSnap.docs[0].id, ...storeSnap.docs[0].data() }
          : null;

        const vouchersList = voucherSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => {
            const scoreA = (a.is_featured ? 4 : 0) + (a.is_exclusive ? 2 : 0);
            const scoreB = (b.is_featured ? 4 : 0) + (b.is_exclusive ? 2 : 0);
            if (scoreB !== scoreA) return scoreB - scoreA;
            return (b.likes || 0) - (a.likes || 0);
          });

        const others = allStoresSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((s) => (s.slug || "").toLowerCase() !== slug)
          .sort((a, b) => {
            const sameCatA = storeData?.category_slug && a.category_slug === storeData.category_slug ? 1 : 0;
            const sameCatB = storeData?.category_slug && b.category_slug === storeData.category_slug ? 1 : 0;
            return sameCatB - sameCatA;
          })
          .slice(0, 5);

        setStore(storeData);
        setVouchers(vouchersList);
        setRelatedStores(others);
      } catch (err) {
        console.error("Firebase store detail load error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadStorePage();
  }, [slug]);

  const codeCount = useMemo(
    () => vouchers.filter((v) => v.type === "code").length,
    [vouchers]
  );
  const dealCount = useMemo(
    () => vouchers.filter((v) => v.type === "deal").length,
    [vouchers]
  );

  const bestDiscount = useMemo(() => {
    let maxNum = -1;
    let label = "";
    vouchers.forEach((v) => {
      const n = parseFloat((v.discount_value || "").replace(/[^0-9.]/g, "")) || 0;
      if (n > maxNum && v.discount_value) {
        maxNum = n;
        label = v.discount_value;
      }
    });
    return label;
  }, [vouchers]);

  const filteredVouchers = useMemo(() => {
    if (filter === "code") return vouchers.filter((v) => v.type === "code");
    if (filter === "deal") return vouchers.filter((v) => v.type === "deal");
    return vouchers;
  }, [vouchers, filter]);

  const handleVote = async (voucher, type) => {
    const newLikes = type === "like" ? (voucher.likes || 0) + 1 : voucher.likes || 0;
    const newDislikes = type === "dislike" ? (voucher.dislikes || 0) + 1 : voucher.dislikes || 0;

    setVouchers((prev) =>
      prev.map((item) =>
        item.id === voucher.id ? { ...item, likes: newLikes, dislikes: newDislikes } : item
      )
    );
    try {
      await updateDoc(doc(db, "vouchers", voucher.id), {
        likes: newLikes,
        dislikes: newDislikes,
      });
    } catch (err) {
      console.error("Vote error:", err);
    }
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const displayName =
    store?.name || slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");

  const storeAffiliateHref = normalizeExternalUrl(
    store?.affiliate_url || store?.website_url || ""
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f6fa] py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="h-44 bg-white rounded-3xl animate-pulse border border-slate-200/70" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 h-72 bg-white rounded-2xl animate-pulse" />
            <div className="lg:col-span-8 space-y-4">
              <div className="h-36 bg-white rounded-2xl animate-pulse" />
              <div className="h-36 bg-white rounded-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!store && vouchers.length === 0) {
    return (
      <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] py-16 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 p-10 text-center shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#ff6b00] flex items-center justify-center mx-auto mb-4">
            <Icons.Ticket className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black">Shop noch nicht angelegt</h1>
          <p className="text-sm text-slate-500 mt-2">
            Für <strong className="text-[#0b1f38]">{displayName}</strong> wurden in Firebase noch keine Daten hinterlegt.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/gutscheine/geschaeft"
              className="bg-[#0b1f38] hover:bg-[#ff6b00] text-white text-xs font-extrabold px-5 py-3 rounded-xl transition"
            >
              Alle Geschäfte ansehen
            </Link>
            <Link
              href="/admin/gutscheine"
              className="bg-orange-50 hover:bg-orange-100 text-[#ff6b00] text-xs font-extrabold px-5 py-3 rounded-xl transition"
            >
              Im Admin anlegen
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-5">
          <Link href="/gutscheine" className="hover:text-[#ff6b00] transition">
            Startseite
          </Link>
          <span>/</span>
          <Link href="/gutscheine/geschaeft" className="hover:text-[#ff6b00] transition">
            Geschäfte
          </Link>
          <span>/</span>
          <span className="text-[#0b1f38] font-bold">{displayName}</span>
        </nav>

        {/* 1. STORE HEADER CARD */}
        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-24 h-24 rounded-2xl bg-[#f8fafc] border border-slate-200 flex items-center justify-center p-3 overflow-hidden shrink-0 shadow-xs">
              {store?.logo_url ? (
                <img
                  src={store.logo_url}
                  alt={displayName}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-2xl font-black text-[#0b1f38]">
                  {displayName.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div>
              {storeAffiliateHref && (
                <div className="mb-2">
                  <a
                    href={storeAffiliateHref}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1.5 bg-orange-50 hover:bg-[#ff6b00] text-[#ff6b00] hover:text-white border border-orange-200 text-xs font-extrabold px-3 py-1 rounded-full transition"
                  >
                    <span>Affiliate-Link</span>
                    <Icons.ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0b1f38]">
                {displayName}{" "}
                <span className="font-semibold text-slate-500">
                  Gutscheine & Rabattcodes
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                {vouchers.length} {vouchers.length === 1 ? "Aktives Angebot" : "Aktive Angebote"} • Täglich redaktionell geprüft
              </p>

              <div className="mt-2.5 flex items-center gap-1.5">
                <div className="flex items-center text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Icons.Star key={s} className="w-4 h-4" />
                  ))}
                </div>
                <span className="text-xs font-black text-[#0b1f38]">
                  {store?.rating || 4.8}
                </span>
                <span className="text-xs text-slate-400">
                  ({store?.reviews_count || 0} Bewertungen)
                </span>
              </div>
            </div>
          </div>

          {storeAffiliateHref && (
            <a
              href={storeAffiliateHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-2xl inline-flex items-center justify-center gap-2 shadow-md transition shrink-0"
            >
              <span>Zum {displayName} Shop</span>
              <Icons.ExternalLink className="w-4 h-4" />
            </a>
          )}
        </section>

        {/* 2. TWO-COLUMN LAYOUT: SIDEBAR + VOUCHER TICKETS */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
              <h2 className="text-xs font-black uppercase tracking-widest text-[#ff6b00]">
                Angebotsübersicht
              </h2>

              <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500">Gesamte Angebote</span>
                  <span className="font-black text-[#0b1f38]">{vouchers.length}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500">Gutscheincodes</span>
                  <span className="font-black text-emerald-600">{codeCount} Aktiv</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500">Direkt-Deals</span>
                  <span className="font-black text-[#0b1f38]">{dealCount}</span>
                </div>
                {bestDiscount && (
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-slate-500">Höchster Rabatt</span>
                    <span className="font-black text-[#ff6b00]">{bestDiscount}</span>
                  </div>
                )}
              </div>

              {store?.description && (
                <div className="pt-3 border-t border-slate-100">
                  <h3 className="text-xs font-extrabold text-[#0b1f38] mb-1">
                    Über {displayName}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {store.description}
                  </p>
                </div>
              )}
            </div>

            {relatedStores.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
                <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                  Ähnliche Shops
                </h2>
                <div className="space-y-2">
                  {relatedStores.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/gutscheine/${rel.slug}`}
                      className="group flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                          {rel.logo_url ? (
                            <img src={rel.logo_url} alt={rel.name} className="w-full h-full object-contain p-1" />
                          ) : (
                            <span className="text-xs font-black text-[#0b1f38]">
                              {rel.name?.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-extrabold text-[#0b1f38] group-hover:text-[#ff6b00] truncate">
                          {rel.name}
                        </span>
                      </div>
                      <Icons.ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#ff6b00] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* RIGHT MAIN VOUCHERS LIST */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: `Alle (${vouchers.length})` },
                { id: "code", label: `Gutscheincodes (${codeCount})` },
                { id: "deal", label: `Angebote (${dealCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold transition ${
                    filter === tab.id
                      ? "bg-[#0b1f38] text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#ff6b00]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredVouchers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
                <p className="text-sm font-bold text-slate-600">
                  Aktuell keine passenden Gutscheine für {displayName} in dieser Kategorie.
                </p>
              </div>
            ) : (
              filteredVouchers.map((v, idx) => {
                const isOpen = expandedId === v.id;
                const isTop = idx === 0 && (v.is_featured || v.is_exclusive);

                return (
                  <div
                    key={v.id}
                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isTop
                        ? "border-[#0b1f38] shadow-lg shadow-[#0b1f38]/10"
                        : "border-slate-200/90 hover:border-[#ff6b00]/60 shadow-xs hover:shadow-lg"
                    }`}
                  >
                    {isTop && (
                      <div className="bg-[#0b1f38] text-white px-5 py-2 flex items-center gap-2 text-[11px] font-black uppercase tracking-wider">
                        <Icons.Sparkles className="w-3.5 h-3.5 text-[#ff6b00]" />
                        <span>Heutiges Top-Angebot für {displayName}</span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-stretch">
                      <div className="sm:w-40 shrink-0 bg-orange-50/70 sm:border-r sm:border-dashed sm:border-orange-200 p-5 flex sm:flex-col items-center justify-between sm:justify-center text-center">
                        <span className="text-3xl font-black text-[#ff6b00] leading-none">
                          {v.discount_value || "Deal"}
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b1f38] sm:mt-1.5">
                          {v.discount_label || "Gutschein"}
                        </span>
                      </div>

                      <div className="flex-1 p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="bg-[#0b1f38] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
                              {v.type === "code" ? "Code" : "Angebot"}
                            </span>
                            {v.is_verified !== false && (
                              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                                <Icons.CheckCircle className="w-3.5 h-3.5" />
                                Heute verifiziert
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-semibold ml-auto">
                              <Icons.Clock className="w-3.5 h-3.5" />
                              Bis {v.valid_until || "Auf Widerruf"}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38] leading-snug">
                            {v.title}
                          </h3>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                          <button
                            onClick={() => setExpandedId(isOpen ? null : v.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#0b1f38] transition"
                          >
                            <span>Details & Bedingungen</span>
                            <Icons.ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <div className="flex items-center gap-2 text-xs font-bold">
                            <button
                              onClick={() => handleVote(v, "like")}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-600 transition"
                            >
                              <Icons.ThumbUp />
                              <span>{v.likes || 0}</span>
                            </button>
                            <button
                              onClick={() => handleVote(v, "dislike")}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-500 transition"
                            >
                              <Icons.ThumbDown />
                              <span>{v.dislikes || 0}</span>
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="mt-3 bg-slate-50 rounded-xl p-3 text-xs text-slate-600 border border-slate-200/70">
                            {v.details || "Direkt im Warenkorb des Online-Shops einlösbar."}
                          </div>
                        )}
                      </div>

                      <div className="sm:w-48 shrink-0 p-5 pt-0 sm:pt-5 flex flex-col justify-center">
                        <button
                          onClick={() => {
                            setSelectedVoucher(v);
                            setCopied(false);
                          }}
                          className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md shadow-orange-500/20 transition transform hover:-translate-y-0.5"
                        >
                          {v.type === "code" ? "Code anzeigen" : "Zum Angebot"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* CODE REVEAL MODAL */}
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
              <Icons.Close />
            </button>

            <span className="inline-block bg-orange-100 text-[#ff6b00] text-xs font-black uppercase px-3 py-1 rounded-full">
              {displayName} • {selectedVoucher.discount_value}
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
                <span>Kein Code nötig – Rabatt wird direkt im Shop aktiviert.</span>
              </div>
            )}

            <a
              href={
                normalizeExternalUrl(selectedVoucher.affiliate_url) ||
                storeAffiliateHref ||
                "#"
              }
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-4 w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-black text-sm py-3.5 rounded-xl shadow-lg shadow-orange-500/25 inline-flex items-center justify-center gap-2 transition"
            >
              <span>Weiter zu {displayName}</span>
              <Icons.ExternalLink />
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