"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

// German-friendly URL slug generator (ä->ae, ö->oe, ü->ue, ß->ss)
function makeSlug(text = "") {
  return text
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Crisp Inline SVG Icons (Zero Emojis)
const Icons = {
  Dashboard: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  ),
  Image: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
  Ticket: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
    </svg>
  ),
  Store: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72" />
    </svg>
  ),
  Tag: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
  ),
  BookOpen: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  Mail: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  Edit: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
    </svg>
  ),
  Trash: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  ),
  Plus: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  ExternalLink: ({ className = "w-3.5 h-3.5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  Download: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
};

export default function MasterVoucherAdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ msg: "", type: "success" });

  // All Firestore Collections State
  const [banners, setBanners] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [stores, setStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [magazines, setMagazines] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  // List Filter States
  const [voucherSearch, setVoucherSearch] = useState("");
  const [voucherShopFilter, setVoucherShopFilter] = useState("ALL");
  const [storeSearch, setStoreSearch] = useState("");

  // =========================================================
  // 1. HERO BANNERS FORM STATE (Startseite Carousel)
  // =========================================================
  const [editBannerId, setEditBannerId] = useState(null);
  const [bannerForm, setBannerForm] = useState({
    image_url: "",
    alt: "",
    link: "/gutscheine/sonder-angebote",
    sort_order: 1,
    is_active: true,
  });

  // =========================================================
  // 2. VOUCHERS & SONDERANGEBOTE FORM STATE
  // =========================================================
  const [editVoucherId, setEditVoucherId] = useState(null);
  const [voucherForm, setVoucherForm] = useState({
    shop_slug: "",
    category_slug: "",
    title: "",
    discount_value: "",
    discount_label: "Gutschein",
    type: "code",
    code: "",
    affiliate_url: "",
    details: "",
    valid_until: "31. Dezember 2026",
    is_featured: false,
    is_exclusive: false,
    is_verified: true,
  });

  // =========================================================
  // 3. STORES / GESCHÄFTE FORM STATE
  // =========================================================
  const [editStoreId, setEditStoreId] = useState(null);
  const [storeForm, setStoreForm] = useState({
    name: "",
    slug: "",
    logo_url: "",
    website_url: "",
    category_slug: "",
    description: "",
    rating: "4.9",
    reviews_count: "120",
    is_featured: true,
  });

  // =========================================================
  // 4. KATEGORIEN FORM STATE
  // =========================================================
  const [editCatId, setEditCatId] = useState(null);
  const [catForm, setCatForm] = useState({
    name: "",
    slug: "",
    description: "",
    image_url: "",
  });

  // =========================================================
  // 5. MAGAZIN / BLOGS FORM STATE
  // =========================================================
  const [editMagId, setEditMagId] = useState(null);
  const [magForm, setMagForm] = useState({
    category: "",
    title: "",
    cover_headline: "",
    subtitle: "",
    cover_image: "",
    read_time: "4 Min. Lesezeit",
    related_shop_slug: "",
    content: "",
    is_featured: false,
  });

  const notify = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "success" }), 3500);
  };

  // =========================================================
  // LOAD ALL COLLECTIONS FROM FIREBASE FIRESTORE
  // =========================================================
  const loadAllData = async () => {
    setLoading(true);
    try {
      const [bSnap, vSnap, sSnap, cSnap, mSnap, nSnap] = await Promise.all([
        getDocs(collection(db, "hero_banners")),
        getDocs(collection(db, "vouchers")),
        getDocs(collection(db, "voucher_stores")),
        getDocs(collection(db, "voucher_categories")),
        getDocs(collection(db, "voucher_magazines")),
        getDocs(collection(db, "newsletter_subscribers")),
      ]);

      setBanners(
        bSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (Number(a.sort_order) || 99) - (Number(b.sort_order) || 99))
      );

      setVouchers(
        vSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0))
      );

      const storesList = sSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      setStores(storesList);

      const catsList = cSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      setCategories(catsList);

      setMagazines(
        mSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0))
      );

      setSubscribers(
        nSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0))
      );
    } catch (err) {
      console.error("Admin fetch error:", err);
      notify("Fehler beim Laden der Firebase-Daten.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // =========================================================
  // HANDLERS: 1. HERO BANNERS
  // =========================================================
  const resetBannerForm = () => {
    setEditBannerId(null);
    setBannerForm({
      image_url: "",
      alt: "",
      link: "/gutscheine/sonder-angebote",
      sort_order: banners.length + 1,
      is_active: true,
    });
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    if (!bannerForm.image_url.trim()) return;
    setSaving(true);
    try {
      const payload = {
        image_url: bannerForm.image_url.trim(),
        alt: bannerForm.alt.trim() || "Gutschify Banner",
        link: bannerForm.link.trim() || "/gutscheine/sonder-angebote",
        sort_order: Number(bannerForm.sort_order) || 1,
        is_active: bannerForm.is_active,
      };
      if (editBannerId) {
        await updateDoc(doc(db, "hero_banners", editBannerId), payload);
        notify("Hero Banner aktualisiert!");
      } else {
        await addDoc(collection(db, "hero_banners"), {
          ...payload,
          created_at: serverTimestamp(),
        });
        notify("Neuer Hero Banner hinzugefügt!");
      }
      resetBannerForm();
      await loadAllData();
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Banners.", "error");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // HANDLERS: 2. VOUCHERS & SONDERANGEBOTE
  // =========================================================
  const resetVoucherForm = () => {
    setEditVoucherId(null);
    setVoucherForm({
      shop_slug: stores[0]?.slug || "",
      category_slug: stores[0]?.category_slug || categories[0]?.slug || "",
      title: "",
      discount_value: "",
      discount_label: "Gutschein",
      type: "code",
      code: "",
      affiliate_url: stores[0]?.website_url || "",
      details: "",
      valid_until: "31. Dezember 2026",
      is_featured: false,
      is_exclusive: false,
      is_verified: true,
    });
  };

  const handleVoucherShopChange = (slug) => {
    const found = stores.find((s) => s.slug === slug);
    setVoucherForm((prev) => ({
      ...prev,
      shop_slug: slug,
      category_slug: found?.category_slug || prev.category_slug,
      affiliate_url: prev.affiliate_url || found?.website_url || "",
    }));
  };

  const handleSaveVoucher = async (e) => {
    e.preventDefault();
    if (!voucherForm.shop_slug || !voucherForm.title.trim()) {
      notify("Bitte wähle einen Shop und gib einen Titel ein.", "error");
      return;
    }
    setSaving(true);
    try {
      const shopObj = stores.find((s) => s.slug === voucherForm.shop_slug);
      const payload = {
        shop_slug: voucherForm.shop_slug,
        shop_name: shopObj?.name || voucherForm.shop_slug,
        category_slug: voucherForm.category_slug || shopObj?.category_slug || "",
        title: voucherForm.title.trim(),
        discount_value: voucherForm.discount_value.trim() || "Deal",
        discount_label: voucherForm.discount_label.trim() || "Gutschein",
        type: voucherForm.type,
        code: voucherForm.type === "code" ? voucherForm.code.trim().toUpperCase() : "",
        affiliate_url: voucherForm.affiliate_url.trim() || shopObj?.website_url || "",
        details: voucherForm.details.trim(),
        valid_until: voucherForm.valid_until.trim() || "Auf Widerruf",
        is_featured: voucherForm.is_featured,
        is_exclusive: voucherForm.is_exclusive,
        is_verified: voucherForm.is_verified,
      };

      if (editVoucherId) {
        await updateDoc(doc(db, "vouchers", editVoucherId), payload);
        notify("Gutschein erfolgreich aktualisiert!");
      } else {
        await addDoc(collection(db, "vouchers"), {
          ...payload,
          likes: 0,
          dislikes: 0,
          created_at: serverTimestamp(),
        });
        notify("Neuer Gutschein veröffentlicht!");
      }
      resetVoucherForm();
      await loadAllData();
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Gutscheins.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleVoucher = async (voucher, field) => {
    try {
      await updateDoc(doc(db, "vouchers", voucher.id), {
        [field]: !voucher[field],
      });
      setVouchers((prev) =>
        prev.map((item) =>
          item.id === voucher.id ? { ...item, [field]: !voucher[field] } : item
        )
      );
      notify("Status aktualisiert.");
    } catch (err) {
      console.error(err);
    }
  };

  // =========================================================
  // HANDLERS: 3. STORES / GESCHÄFTE
  // =========================================================
  const resetStoreForm = () => {
    setEditStoreId(null);
    setStoreForm({
      name: "",
      slug: "",
      logo_url: "",
      website_url: "",
      category_slug: categories[0]?.slug || "",
      description: "",
      rating: "4.9",
      reviews_count: "120",
      is_featured: true,
    });
  };

  const handleSaveStore = async (e) => {
    e.preventDefault();
    if (!storeForm.name.trim()) return;
    setSaving(true);
    try {
      const finalSlug = makeSlug(storeForm.slug || storeForm.name);
      const payload = {
        name: storeForm.name.trim(),
        slug: finalSlug,
        logo_url: storeForm.logo_url.trim(),
        website_url: storeForm.website_url.trim(),
        category_slug: storeForm.category_slug,
        description: storeForm.description.trim(),
        rating: parseFloat(storeForm.rating) || 4.8,
        reviews_count: parseInt(storeForm.reviews_count, 10) || 0,
        is_featured: storeForm.is_featured,
      };

      if (editStoreId) {
        await updateDoc(doc(db, "voucher_stores", editStoreId), payload);
        notify("Geschäft erfolgreich aktualisiert!");
      } else {
        await addDoc(collection(db, "voucher_stores"), {
          ...payload,
          created_at: serverTimestamp(),
        });
        notify("Neues Geschäft angelegt!");
      }
      resetStoreForm();
      await loadAllData();
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Geschäfts.", "error");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // HANDLERS: 4. KATEGORIEN
  // =========================================================
  const resetCatForm = () => {
    setEditCatId(null);
    setCatForm({ name: "", slug: "", description: "", image_url: "" });
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    setSaving(true);
    try {
      const finalSlug = makeSlug(catForm.slug || catForm.name);
      const payload = {
        name: catForm.name.trim(),
        slug: finalSlug,
        description: catForm.description.trim(),
        image_url: catForm.image_url.trim(),
      };

      if (editCatId) {
        await updateDoc(doc(db, "voucher_categories", editCatId), payload);
        notify("Kategorie aktualisiert!");
      } else {
        await addDoc(collection(db, "voucher_categories"), {
          ...payload,
          created_at: serverTimestamp(),
        });
        notify("Neue Kategorie erstellt!");
      }
      resetCatForm();
      await loadAllData();
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern der Kategorie.", "error");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // HANDLERS: 5. MAGAZIN / BLOGS
  // =========================================================
  const resetMagForm = () => {
    setEditMagId(null);
    setMagForm({
      category: "",
      title: "",
      cover_headline: "",
      subtitle: "",
      cover_image: "",
      read_time: "4 Min. Lesezeit",
      related_shop_slug: "",
      content: "",
      is_featured: false,
    });
  };

  const handleSaveMagazine = async (e) => {
    e.preventDefault();
    if (!magForm.title.trim() || !magForm.category.trim()) return;
    setSaving(true);
    try {
      const payload = {
        category: magForm.category.trim(),
        title: magForm.title.trim(),
        cover_headline: magForm.cover_headline.trim() || magForm.title.trim(),
        subtitle: magForm.subtitle.trim(),
        cover_image: magForm.cover_image.trim(),
        read_time: magForm.read_time.trim() || "4 Min. Lesezeit",
        related_shop_slug: magForm.related_shop_slug.trim().toLowerCase(),
        content: magForm.content.trim(),
        is_featured: magForm.is_featured,
      };

      if (editMagId) {
        await updateDoc(doc(db, "voucher_magazines", editMagId), payload);
        notify("Magazin-Beitrag aktualisiert!");
      } else {
        await addDoc(collection(db, "voucher_magazines"), {
          ...payload,
          created_at: serverTimestamp(),
        });
        notify("Magazin-Beitrag veröffentlicht!");
      }
      resetMagForm();
      await loadAllData();
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Artikels.", "error");
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // UNIVERSAL DELETE HANDLER
  // =========================================================
  const handleDeleteDoc = async (collectionName, id, label = "Eintrag") => {
    if (!confirm(`${label} wirklich endgültig löschen?`)) return;
    try {
      await deleteDoc(doc(db, collectionName, id));
      notify(`${label} gelöscht.`);
      await loadAllData();
    } catch (err) {
      console.error(err);
      notify("Fehler beim Löschen.", "error");
    }
  };

  // CSV Export for Newsletter Subscribers
  const handleExportCsv = () => {
    if (subscribers.length === 0) return;
    const rows = [
      ["Email", "Quelle", "Datum"],
      ...subscribers.map((s) => [
        s.email || "",
        s.source || "portal",
        s.created_at?.seconds
          ? new Date(s.created_at.seconds * 1000).toLocaleDateString("de-DE")
          : "",
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gutschify-newsletter-abonnenten.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filtered lists for Vouchers & Stores
  const filteredVouchers = useMemo(() => {
    return vouchers.filter((v) => {
      if (voucherShopFilter !== "ALL" && v.shop_slug !== voucherShopFilter) return false;
      if (voucherSearch.trim()) {
        const q = voucherSearch.toLowerCase();
        return (
          (v.title || "").toLowerCase().includes(q) ||
          (v.shop_name || "").toLowerCase().includes(q) ||
          (v.code || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [vouchers, voucherShopFilter, voucherSearch]);

  const filteredStores = useMemo(() => {
    return stores.filter((s) => {
      if (!storeSearch.trim()) return true;
      const q = storeSearch.toLowerCase();
      return (
        (s.name || "").toLowerCase().includes(q) ||
        (s.slug || "").toLowerCase().includes(q)
      );
    });
  }, [stores, storeSearch]);

  const navItems = [
    { id: "overview", label: "Übersicht", pageHint: "Dashboard", icon: Icons.Dashboard },
    { id: "banners", label: "Startseite Hero", pageHint: "/gutscheine", count: banners.length, icon: Icons.Image },
    { id: "vouchers", label: "Gutscheine & Deals", pageHint: "Alle Seiten", count: vouchers.length, icon: Icons.Ticket },
    { id: "stores", label: "Geschäfte / Shops", pageHint: "/geschaeft", count: stores.length, icon: Icons.Store },
    { id: "categories", label: "Kategorien", pageHint: "/kategorien", count: categories.length, icon: Icons.Tag },
    { id: "magazine", label: "Magazin / Blogs", pageHint: "/magazine", count: magazines.length, icon: Icons.BookOpen },
    { id: "newsletter", label: "Newsletter", pageHint: "Abonnenten", count: subscribers.length, icon: Icons.Mail },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fa] text-[#0b1f38] pb-20">
      {/* TOP ADMIN HEADER */}
      <header className="sticky top-0 z-40 bg-[#0b1f38] text-white border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#ff4500] flex items-center justify-center font-black text-white shadow-md">
              %
            </div>
            <div>
              <h1 className="font-black text-sm sm:text-base leading-none tracking-tight">
                Gutschify Content Studio
              </h1>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Firebase Backend • Alle Seiten zentral verwalten
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/gutscheine"
              target="_blank"
              className="bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-extrabold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 shadow-md transition"
            >
              <span>Live-Portal ansehen</span>
              <Icons.ExternalLink />
            </Link>
          </div>
        </div>
      </header>

      {/* TOAST NOTIFICATION */}
      {toast.msg && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3.5 rounded-2xl text-white text-xs sm:text-sm font-extrabold shadow-2xl transition ${
            toast.type === "error" ? "bg-red-600" : "bg-emerald-600"
          }`}
        >
          {toast.msg}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT PAGE-BY-PAGE SIDEBAR NAVIGATION */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 p-2.5 shadow-xs lg:sticky lg:top-22 flex lg:flex-col gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition shrink-0 lg:shrink ${
                    active
                      ? "bg-[#0b1f38] text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0b1f38]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={active ? "text-[#ff6b00]" : "text-slate-400"}>
                      <IconComp />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold truncate">{item.label}</p>
                      <p
                        className={`text-[10px] truncate hidden lg:block ${
                          active ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        {item.pageHint}
                      </p>
                    </div>
                  </div>
                  {typeof item.count === "number" && (
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        active
                          ? "bg-[#ff6b00] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* MAIN WORKSPACE */}
          <main className="lg:col-span-9 space-y-6">
            {/* ===================================================== */}
            {/* TAB 0: OVERVIEW DASHBOARD                             */}
            {/* ===================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#0b1f38] to-[#14355e] text-white rounded-3xl p-6 sm:p-8 shadow-lg">
                  <span className="text-[11px] font-black uppercase tracking-widest text-orange-300">
                    Zentrale Steuerung
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black mt-1">
                    Willkommen im Gutschify Backend
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
                    Wähle links eine Seite aus, um Hero-Banner, Kategorien, Partner-Shops, Gutscheincodes oder Magazin-Beiträge direkt in Firebase hinzuzufügen oder zu bearbeiten.
                  </p>
                </div>

                {/* Live Collection Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      tab: "banners",
                      title: "Startseite Hero Banner",
                      route: "/gutscheine",
                      count: banners.length,
                      desc: "HD Carousel Bilder & Ziel-Links verwalten",
                      icon: Icons.Image,
                    },
                    {
                      tab: "vouchers",
                      title: "Gutscheine & Sonderangebote",
                      route: "/gutscheine/sonder-angebote",
                      count: vouchers.length,
                      desc: "Rabattcodes, Blitz-Deals & Exklusiv-Tags",
                      icon: Icons.Ticket,
                    },
                    {
                      tab: "stores",
                      title: "Geschäfte / Partner-Shops",
                      route: "/gutscheine/geschaeft",
                      count: stores.length,
                      desc: "Marken-Logos, Bewertungen & Shop-Seiten",
                      icon: Icons.Store,
                    },
                    {
                      tab: "categories",
                      title: "Themen-Kategorien",
                      route: "/gutscheine/kategorien",
                      count: categories.length,
                      desc: "Bento-Kategorien & Icon-Grafiken",
                      icon: Icons.Tag,
                    },
                    {
                      tab: "magazine",
                      title: "Magazin & Blog-Beiträge",
                      route: "/gutscheine/magazine",
                      count: magazines.length,
                      desc: "Ratgeber, Titelstorys & verknüpfte Shops",
                      icon: Icons.BookOpen,
                    },
                    {
                      tab: "newsletter",
                      title: "Newsletter Abonnenten",
                      route: "CSV Export",
                      count: subscribers.length,
                      desc: "Gesammelte Deal-Alarm E-Mails",
                      icon: Icons.Mail,
                    },
                  ].map((card) => {
                    const CardIcon = card.icon;
                    return (
                      <div
                        key={card.tab}
                        onClick={() => setActiveTab(card.tab)}
                        className="group cursor-pointer bg-white rounded-2xl border border-slate-200/90 p-5 hover:border-[#ff6b00] hover:shadow-xl transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff6b00] group-hover:bg-[#0b1f38] group-hover:text-white flex items-center justify-center transition">
                              <CardIcon />
                            </div>
                            <span className="text-2xl font-black text-[#0b1f38]">
                              {loading ? "—" : card.count}
                            </span>
                          </div>
                          <h3 className="font-black text-sm text-[#0b1f38] group-hover:text-[#ff6b00] transition">
                            {card.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">{card.desc}</p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
                          <span className="text-slate-400 font-mono">{card.route}</span>
                          <span className="text-[#ff6b00]">Verwalten →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* TAB 1: STARTSEITE HERO CAROUSEL BANNERS               */}
            {/* ===================================================== */}
            {activeTab === "banners" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveBanner}
                  className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-black text-base">
                      {editBannerId ? "Hero Banner bearbeiten" : "Neuer Hero Banner"}
                    </h2>
                    {editBannerId && (
                      <button
                        type="button"
                        onClick={resetBannerForm}
                        className="text-xs font-bold text-slate-400 hover:text-[#0b1f38]"
                      >
                        Abbrechen
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Steuert das Particle-Carousel auf der Startseite (<code className="font-mono">/gutscheine</code>). Empfohlene Größe: <strong>1600×550 px</strong>.
                  </p>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      HD Banner Bild-URL *
                    </label>
                    <input
                      type="text"
                      required
                      value={bannerForm.image_url}
                      onChange={(e) =>
                        setBannerForm({ ...bannerForm, image_url: e.target.value })
                      }
                      placeholder="/banners/banner1.jpg oder https://..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  {bannerForm.image_url && (
                    <div className="h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                      <img
                        src={bannerForm.image_url}
                        alt="Vorschau"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Banner Titel / Alt-Text
                    </label>
                    <input
                      type="text"
                      value={bannerForm.alt}
                      onChange={(e) => setBannerForm({ ...bannerForm, alt: e.target.value })}
                      placeholder="z.B. Technik Deals bis 50%"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Klick-Ziel (Link)
                      </label>
                      <input
                        type="text"
                        value={bannerForm.link}
                        onChange={(e) =>
                          setBannerForm({ ...bannerForm, link: e.target.value })
                        }
                        placeholder="/gutscheine/sonder-angebote"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Reihenfolge
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={bannerForm.sort_order}
                        onChange={(e) =>
                          setBannerForm({ ...bannerForm, sort_order: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bannerForm.is_active}
                      onChange={(e) =>
                        setBannerForm({ ...bannerForm, is_active: e.target.checked })
                      }
                    />
                    Banner ist aktiv auf der Startseite
                  </label>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-extrabold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving
                      ? "Speichert..."
                      : editBannerId
                      ? "Änderungen speichern"
                      : "+ Banner hinzufügen"}
                  </button>
                </form>

                {/* Banner List */}
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                  <h2 className="font-black text-base">
                    Aktive Hero-Slides ({banners.length})
                  </h2>

                  {banners.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-xl">
                      Noch keine eigenen Banner gespeichert (aktuell werden Standard-HD-Bilder angezeigt).
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {banners.map((b) => (
                        <div
                          key={b.id}
                          className="p-3 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={b.image_url}
                              alt={b.alt}
                              className="w-24 h-14 rounded-xl object-cover shrink-0 border border-slate-100"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black bg-[#0b1f38] text-white px-2 py-0.5 rounded">
                                  #{b.sort_order || 1}
                                </span>
                                <span
                                  className={`text-[10px] font-black px-2 py-0.5 rounded ${
                                    b.is_active !== false
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-slate-100 text-slate-400"
                                  }`}
                                >
                                  {b.is_active !== false ? "Aktiv" : "Inaktiv"}
                                </span>
                              </div>
                              <p className="font-bold text-sm truncate mt-1">{b.alt}</p>
                              <p className="text-[11px] font-mono text-slate-400 truncate">
                                {b.link}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => {
                                setEditBannerId(b.id);
                                setBannerForm({
                                  image_url: b.image_url || "",
                                  alt: b.alt || "",
                                  link: b.link || "/gutscheine/sonder-angebote",
                                  sort_order: b.sort_order || 1,
                                  is_active: b.is_active !== false,
                                });
                              }}
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#0b1f38] hover:text-white transition"
                              title="Bearbeiten"
                            >
                              <Icons.Edit />
                            </button>
                            <button
                              onClick={() => handleDeleteDoc("hero_banners", b.id, "Banner")}
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                              title="Löschen"
                            >
                              <Icons.Trash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* TAB 2: GUTSCHEINE & SONDERANGEBOTE                    */}
            {/* ===================================================== */}
            {activeTab === "vouchers" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveVoucher}
                  className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-black text-base">
                      {editVoucherId ? "Gutschein bearbeiten" : "Neuer Gutschein / Deal"}
                    </h2>
                    {editVoucherId && (
                      <button
                        type="button"
                        onClick={resetVoucherForm}
                        className="text-xs font-bold text-slate-400 hover:text-[#0b1f38]"
                      >
                        Abbrechen
                      </button>
                    )}
                  </div>

                  {stores.length === 0 && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl font-semibold">
                      Hinweis: Lege zuerst unter <strong>Geschäfte / Shops</strong> einen Shop an, damit du ihn hier auswählen kannst.
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Shop auswählen *
                      </label>
                      <select
                        required
                        value={voucherForm.shop_slug}
                        onChange={(e) => handleVoucherShopChange(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="">-- Shop --</option>
                        {stores.map((s) => (
                          <option key={s.id} value={s.slug}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Kategorie
                      </label>
                      <select
                        value={voucherForm.category_slug}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, category_slug: e.target.value })
                        }
                        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="">-- Kategorie --</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Angebotstitel *
                    </label>
                    <input
                      type="text"
                      required
                      value={voucherForm.title}
                      onChange={(e) =>
                        setVoucherForm({ ...voucherForm, title: e.target.value })
                      }
                      placeholder="z.B. 15 % Rabatt auf alle Powerstations + Gratis Versand"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Rabatt-Wert *
                      </label>
                      <input
                        type="text"
                        required
                        value={voucherForm.discount_value}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, discount_value: e.target.value })
                        }
                        placeholder="15% oder 20€"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Badge-Label
                      </label>
                      <input
                        type="text"
                        value={voucherForm.discount_label}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, discount_label: e.target.value })
                        }
                        placeholder="Gutschein / Sale"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Typ
                      </label>
                      <select
                        value={voucherForm.type}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, type: e.target.value })
                        }
                        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="code">Gutscheincode</option>
                        <option value="deal">Angebot (ohne Code)</option>
                      </select>
                    </div>

                    {voucherForm.type === "code" && (
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Gutscheincode *
                        </label>
                        <input
                          type="text"
                          required
                          value={voucherForm.code}
                          onChange={(e) =>
                            setVoucherForm({ ...voucherForm, code: e.target.value })
                          }
                          placeholder="SPAREN15"
                          className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Gültig bis
                      </label>
                      <input
                        type="text"
                        value={voucherForm.valid_until}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, valid_until: e.target.value })
                        }
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Shop / Affiliate Link
                      </label>
                      <input
                        type="url"
                        value={voucherForm.affiliate_url}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, affiliate_url: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Bedingungen & Details
                    </label>
                    <textarea
                      rows={2}
                      value={voucherForm.details}
                      onChange={(e) =>
                        setVoucherForm({ ...voucherForm, details: e.target.value })
                      }
                      placeholder="z.B. Gültig ab 50 € Mindestbestellwert für Neukunden."
                      className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={voucherForm.is_featured}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, is_featured: e.target.checked })
                        }
                      />
                      Top-Empfehlung (Startseite)
                    </label>
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={voucherForm.is_exclusive}
                        onChange={(e) =>
                          setVoucherForm({ ...voucherForm, is_exclusive: e.target.checked })
                        }
                      />
                      Exklusiv / Sonderangebot
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-extrabold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving
                      ? "Speichert..."
                      : editVoucherId
                      ? "Änderungen speichern"
                      : "+ Gutschein veröffentlichen"}
                  </button>
                </form>

                {/* Vouchers Management Table */}
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <h2 className="font-black text-base">
                      Alle Gutscheine ({filteredVouchers.length})
                    </h2>

                    <div className="flex items-center gap-2">
                      <div className="relative flex-1 sm:w-44">
                        <Icons.Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={voucherSearch}
                          onChange={(e) => setVoucherSearch(e.target.value)}
                          placeholder="Suchen..."
                          className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:border-[#ff6b00]"
                        />
                      </div>

                      <select
                        value={voucherShopFilter}
                        onChange={(e) => setVoucherShopFilter(e.target.value)}
                        className="px-2.5 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white outline-none"
                      >
                        <option value="ALL">Alle Shops</option>
                        {stores.map((s) => (
                          <option key={s.id} value={s.slug}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {filteredVouchers.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center border border-dashed border-slate-200 rounded-xl">
                      Keine Gutscheine gefunden.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {filteredVouchers.map((v) => (
                        <div
                          key={v.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="bg-[#0b1f38] text-white text-[10px] font-black px-2 py-0.5 rounded">
                                {v.shop_name}
                              </span>
                              <span className="bg-orange-100 text-[#ff6b00] text-[10px] font-black px-2 py-0.5 rounded">
                                {v.discount_value}
                              </span>
                              {v.code && (
                                <span className="font-mono text-[11px] font-bold bg-slate-100 px-2 py-0.5 rounded">
                                  {v.code}
                                </span>
                              )}
                            </div>
                            <p className="font-bold text-sm mt-1 truncate">{v.title}</p>

                            {/* Quick Status Toggles */}
                            <div className="flex items-center gap-2 mt-1.5">
                              <button
                                onClick={() => handleQuickToggleVoucher(v, "is_featured")}
                                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full transition ${
                                  v.is_featured
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-slate-100 text-slate-400 hover:text-slate-700"
                                }`}
                              >
                                {v.is_featured ? "★ Top-Empfehlung" : "☆ Standard"}
                              </button>
                              <button
                                onClick={() => handleQuickToggleVoucher(v, "is_exclusive")}
                                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full transition ${
                                  v.is_exclusive
                                    ? "bg-orange-100 text-[#ff6b00]"
                                    : "bg-slate-100 text-slate-400 hover:text-slate-700"
                                }`}
                              >
                                {v.is_exclusive ? "Exklusiv" : "Normal"}
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => {
                                setEditVoucherId(v.id);
                                setVoucherForm({
                                  shop_slug: v.shop_slug || "",
                                  category_slug: v.category_slug || "",
                                  title: v.title || "",
                                  discount_value: v.discount_value || "",
                                  discount_label: v.discount_label || "Gutschein",
                                  type: v.type || "code",
                                  code: v.code || "",
                                  affiliate_url: v.affiliate_url || "",
                                  details: v.details || "",
                                  valid_until: v.valid_until || "31. Dezember 2026",
                                  is_featured: !!v.is_featured,
                                  is_exclusive: !!v.is_exclusive,
                                  is_verified: v.is_verified !== false,
                                });
                              }}
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#0b1f38] hover:text-white transition"
                              title="Bearbeiten"
                            >
                              <Icons.Edit />
                            </button>
                            <button
                              onClick={() => handleDeleteDoc("vouchers", v.id, "Gutschein")}
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                              title="Löschen"
                            >
                              <Icons.Trash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* TAB 3: GESCHÄFTE / PARTNER-SHOPS                      */}
            {/* ===================================================== */}
            {activeTab === "stores" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveStore}
                  className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-black text-base">
                      {editStoreId ? "Geschäft bearbeiten" : "Neues Geschäft anlegen"}
                    </h2>
                    {editStoreId && (
                      <button
                        type="button"
                        onClick={resetStoreForm}
                        className="text-xs font-bold text-slate-400 hover:text-[#0b1f38]"
                      >
                        Abbrechen
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Shop-Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={storeForm.name}
                      onChange={(e) =>
                        setStoreForm({
                          ...storeForm,
                          name: e.target.value,
                          slug: editStoreId ? storeForm.slug : makeSlug(e.target.value),
                        })
                      }
                      placeholder="z.B. Allpowers"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        URL-Slug *
                      </label>
                      <input
                        type="text"
                        required
                        value={storeForm.slug}
                        onChange={(e) =>
                          setStoreForm({ ...storeForm, slug: makeSlug(e.target.value) })
                        }
                        placeholder="allpowers"
                        className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Haupt-Kategorie
                      </label>
                      <select
                        value={storeForm.category_slug}
                        onChange={(e) =>
                          setStoreForm({ ...storeForm, category_slug: e.target.value })
                        }
                        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="">-- Kategorie --</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Marken-Logo URL
                    </label>
                    <input
                      type="text"
                      value={storeForm.logo_url}
                      onChange={(e) =>
                        setStoreForm({ ...storeForm, logo_url: e.target.value })
                      }
                      placeholder="https://... oder /logos/allpowers.png"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Offizielle Shop-URL
                    </label>
                    <input
                      type="url"
                      value={storeForm.website_url}
                      onChange={(e) =>
                        setStoreForm({ ...storeForm, website_url: e.target.value })
                      }
                      placeholder="https://de.iallpowers.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Bewertung (1–5)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="5"
                        value={storeForm.rating}
                        onChange={(e) =>
                          setStoreForm({ ...storeForm, rating: e.target.value })
                        }
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Anzahl Bewertungen
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={storeForm.reviews_count}
                        onChange={(e) =>
                          setStoreForm({ ...storeForm, reviews_count: e.target.value })
                        }
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Shop-Beschreibung
                    </label>
                    <textarea
                      rows={2}
                      value={storeForm.description}
                      onChange={(e) =>
                        setStoreForm({ ...storeForm, description: e.target.value })
                      }
                      placeholder="Kurze Info über den Shop..."
                      className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={storeForm.is_featured}
                      onChange={(e) =>
                        setStoreForm({ ...storeForm, is_featured: e.target.checked })
                      }
                    />
                    Auf der Startseite unter „Beliebte Shops“ zeigen
                  </label>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-extrabold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving
                      ? "Speichert..."
                      : editStoreId
                      ? "Änderungen speichern"
                      : "+ Geschäft speichern"}
                  </button>
                </form>

                {/* Stores List */}
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-black text-base">
                      Alle Geschäfte ({filteredStores.length})
                    </h2>
                    <div className="relative w-48">
                      <Icons.Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={storeSearch}
                        onChange={(e) => setStoreSearch(e.target.value)}
                        placeholder="Shop suchen..."
                        className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  </div>

                  {filteredStores.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center border border-dashed border-slate-200 rounded-xl">
                      Keine Geschäfte gefunden.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {filteredStores.map((s) => (
                        <div
                          key={s.id}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                              {s.logo_url ? (
                                <img
                                  src={s.logo_url}
                                  alt={s.name}
                                  className="w-full h-full object-contain p-1.5"
                                />
                              ) : (
                                <span className="text-xs font-black text-[#0b1f38]">
                                  {s.name?.slice(0, 2).toUpperCase()}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-extrabold text-sm truncate">{s.name}</p>
                              <p className="text-[11px] font-mono text-slate-400 truncate">
                                /gutscheine/{s.slug}
                                {s.category_slug ? ` • ${s.category_slug}` : ""}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <Link
                              href={`/gutscheine/${s.slug}`}
                              target="_blank"
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#ff6b00] hover:text-white transition"
                              title="Shop-Seite öffnen"
                            >
                              <Icons.ExternalLink />
                            </Link>
                            <button
                              onClick={() => {
                                setEditStoreId(s.id);
                                setStoreForm({
                                  name: s.name || "",
                                  slug: s.slug || "",
                                  logo_url: s.logo_url || "",
                                  website_url: s.website_url || "",
                                  category_slug: s.category_slug || "",
                                  description: s.description || "",
                                  rating: String(s.rating || "4.9"),
                                  reviews_count: String(s.reviews_count || "120"),
                                  is_featured: s.is_featured !== false,
                                });
                              }}
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#0b1f38] hover:text-white transition"
                              title="Bearbeiten"
                            >
                              <Icons.Edit />
                            </button>
                            <button
                              onClick={() =>
                                handleDeleteDoc("voucher_stores", s.id, "Geschäft")
                              }
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                              title="Löschen"
                            >
                              <Icons.Trash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* TAB 4: KATEGORIEN                                     */}
            {/* ===================================================== */}
            {activeTab === "categories" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveCategory}
                  className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-black text-base">
                      {editCatId ? "Kategorie bearbeiten" : "Neue Kategorie anlegen"}
                    </h2>
                    {editCatId && (
                      <button
                        type="button"
                        onClick={resetCatForm}
                        className="text-xs font-bold text-slate-400 hover:text-[#0b1f38]"
                      >
                        Abbrechen
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Kategorie-Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={catForm.name}
                      onChange={(e) =>
                        setCatForm({
                          ...catForm,
                          name: e.target.value,
                          slug: editCatId ? catForm.slug : makeSlug(e.target.value),
                        })
                      }
                      placeholder="z.B. Elektronik & Technik"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      URL-Slug *
                    </label>
                    <input
                      type="text"
                      required
                      value={catForm.slug}
                      onChange={(e) =>
                        setCatForm({ ...catForm, slug: makeSlug(e.target.value) })
                      }
                      placeholder="elektronik-technik"
                      className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Kurzbeschreibung
                    </label>
                    <input
                      type="text"
                      value={catForm.description}
                      onChange={(e) =>
                        setCatForm({ ...catForm, description: e.target.value })
                      }
                      placeholder="z.B. Powerstations, Smart Home & Gadgets"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Custom Icon / Bild-URL (optional)
                    </label>
                    <input
                      type="text"
                      value={catForm.image_url}
                      onChange={(e) =>
                        setCatForm({ ...catForm, image_url: e.target.value })
                      }
                      placeholder="Leer lassen für automatisches SVG-Icon"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-extrabold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving
                      ? "Speichert..."
                      : editCatId
                      ? "Änderungen speichern"
                      : "+ Kategorie speichern"}
                  </button>
                </form>

                {/* Categories List */}
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                  <h2 className="font-black text-base">
                    Gespeicherte Kategorien ({categories.length})
                  </h2>

                  {categories.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center border border-dashed border-slate-200 rounded-xl">
                      Noch keine Kategorien vorhanden.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {categories.map((c) => (
                        <div
                          key={c.id}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="font-extrabold text-sm">{c.name}</p>
                            <p className="text-xs text-slate-500 truncate">
                              {c.description || "Keine Beschreibung"} •{" "}
                              <span className="font-mono text-slate-400">{c.slug}</span>
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => {
                                setEditCatId(c.id);
                                setCatForm({
                                  name: c.name || "",
                                  slug: c.slug || "",
                                  description: c.description || "",
                                  image_url: c.image_url || "",
                                });
                              }}
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#0b1f38] hover:text-white transition"
                              title="Bearbeiten"
                            >
                              <Icons.Edit />
                            </button>
                            <button
                              onClick={() =>
                                handleDeleteDoc("voucher_categories", c.id, "Kategorie")
                              }
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                              title="Löschen"
                            >
                              <Icons.Trash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* TAB 5: MAGAZIN / BLOGS                                */}
            {/* ===================================================== */}
            {activeTab === "magazine" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveMagazine}
                  className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-black text-base">
                      {editMagId ? "Beitrag bearbeiten" : "Neuer Magazin-Beitrag"}
                    </h2>
                    {editMagId && (
                      <button
                        type="button"
                        onClick={resetMagForm}
                        className="text-xs font-bold text-slate-400 hover:text-[#0b1f38]"
                      >
                        Abbrechen
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Themenwelt / Kategorie *
                    </label>
                    <input
                      type="text"
                      required
                      value={magForm.category}
                      onChange={(e) =>
                        setMagForm({ ...magForm, category: e.target.value })
                      }
                      placeholder="z.B. Spartipps, Technik, Wohntrends"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Artikel-Titel *
                    </label>
                    <input
                      type="text"
                      required
                      value={magForm.title}
                      onChange={(e) =>
                        setMagForm({ ...magForm, title: e.target.value })
                      }
                      placeholder="z.B. Die besten Solar-Powerstations 2026 im Vergleich"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Bild-Overlay Text (optional)
                    </label>
                    <input
                      type="text"
                      value={magForm.cover_headline}
                      onChange={(e) =>
                        setMagForm({ ...magForm, cover_headline: e.target.value })
                      }
                      placeholder="Kurzer Titel direkt auf dem Cover-Bild"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Kurzbeschreibung / Teaser
                    </label>
                    <input
                      type="text"
                      value={magForm.subtitle}
                      onChange={(e) =>
                        setMagForm({ ...magForm, subtitle: e.target.value })
                      }
                      placeholder="1–2 Sätze Zusammenfassung"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Titelbild URL (HD)
                    </label>
                    <input
                      type="text"
                      value={magForm.cover_image}
                      onChange={(e) =>
                        setMagForm({ ...magForm, cover_image: e.target.value })
                      }
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Lesezeit
                      </label>
                      <input
                        type="text"
                        value={magForm.read_time}
                        onChange={(e) =>
                          setMagForm({ ...magForm, read_time: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Verknüpfter Shop
                      </label>
                      <select
                        value={magForm.related_shop_slug}
                        onChange={(e) =>
                          setMagForm({
                            ...magForm,
                            related_shop_slug: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="">-- Kein Shop --</option>
                        {stores.map((s) => (
                          <option key={s.id} value={s.slug}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Vollständiger Artikeltext *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={magForm.content}
                      onChange={(e) =>
                        setMagForm({ ...magForm, content: e.target.value })
                      }
                      placeholder="Hier den kompletten Blog-Text schreiben..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={magForm.is_featured}
                      onChange={(e) =>
                        setMagForm({ ...magForm, is_featured: e.target.checked })
                      }
                    />
                    Als Titelstory ganz oben im Magazin hervorheben
                  </label>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-extrabold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving
                      ? "Speichert..."
                      : editMagId
                      ? "Änderungen speichern"
                      : "+ Beitrag veröffentlichen"}
                  </button>
                </form>

                {/* Magazine Articles List */}
                <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                  <h2 className="font-black text-base">
                    Veröffentlichte Magazin-Beiträge ({magazines.length})
                  </h2>

                  {magazines.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center border border-dashed border-slate-200 rounded-xl">
                      Noch keine Blog-Beiträge veröffentlicht.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {magazines.map((m) => (
                        <div
                          key={m.id}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {m.cover_image && (
                              <img
                                src={m.cover_image}
                                alt={m.title}
                                className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-100"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-black uppercase bg-orange-50 text-[#ff6b00] px-2 py-0.5 rounded">
                                  {m.category}
                                </span>
                                {m.is_featured && (
                                  <span className="text-[10px] font-black uppercase bg-[#0b1f38] text-white px-2 py-0.5 rounded">
                                    Titelstory
                                  </span>
                                )}
                              </div>
                              <p className="font-bold text-sm mt-1 truncate">{m.title}</p>
                              <p className="text-xs text-slate-400 truncate">
                                {m.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => {
                                setEditMagId(m.id);
                                setMagForm({
                                  category: m.category || "",
                                  title: m.title || "",
                                  cover_headline: m.cover_headline || "",
                                  subtitle: m.subtitle || "",
                                  cover_image: m.cover_image || "",
                                  read_time: m.read_time || "4 Min. Lesezeit",
                                  related_shop_slug: m.related_shop_slug || "",
                                  content: m.content || "",
                                  is_featured: !!m.is_featured,
                                });
                              }}
                              className="p-2 rounded-lg bg-slate-100 hover:bg-[#0b1f38] hover:text-white transition"
                              title="Bearbeiten"
                            >
                              <Icons.Edit />
                            </button>
                            <button
                              onClick={() =>
                                handleDeleteDoc("voucher_magazines", m.id, "Beitrag")
                              }
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                              title="Löschen"
                            >
                              <Icons.Trash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ===================================================== */}
            {/* TAB 6: NEWSLETTER ABONNENTEN                          */}
            {/* ===================================================== */}
            {activeTab === "newsletter" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-black text-base">
                      Newsletter-Abonnenten ({subscribers.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Alle E-Mail-Anmeldungen von Startseite, Sonderangebote und Kategorien.
                    </p>
                  </div>

                  {subscribers.length > 0 && (
                    <button
                      onClick={handleExportCsv}
                      className="bg-[#0b1f38] hover:bg-[#ff6b00] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 transition self-start"
                    >
                      <Icons.Download />
                      <span>CSV exportieren</span>
                    </button>
                  )}
                </div>

                {subscribers.length === 0 ? (
                  <p className="text-xs text-slate-500 py-10 text-center border border-dashed border-slate-200 rounded-xl">
                    Noch keine Newsletter-Anmeldungen vorhanden.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {subscribers.map((sub) => (
                      <div
                        key={sub.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-bold text-sm">{sub.email}</p>
                          <p className="text-[11px] text-slate-400">
                            Quelle: {sub.source || "Startseite"} •{" "}
                            {sub.created_at?.seconds
                              ? new Date(
                                  sub.created_at.seconds * 1000
                                ).toLocaleDateString("de-DE")
                              : "Gerade eben"}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            handleDeleteDoc(
                              "newsletter_subscribers",
                              sub.id,
                              "Abonnent"
                            )
                          }
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                          title="Löschen"
                        >
                          <Icons.Trash />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}