"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db, createTeamAuthAccount } from "@/lib/firebase";

const makeSlug = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const normalizeUrl = (url) => {
  const clean = (url || "").trim();
  if (!clean) return "";
  if (clean === "#") return "#";
  if (!/^https?:\/\//i.test(clean)) {
    return `https://${clean}`;
  }
  return clean;
};

export default function AdminDashboardPage() {
  const router = useRouter();

  // Auth & Role State
  const [authLoading, setAuthLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null); // { uid, email, name, role }
  const [activeTab, setActiveTab] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // UI Feedback
  const [dataLoading, setDataLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ type: "success", text: "" });

  // Live Firestore Collections
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [banners, setBanners] = useState([]);
  const [articles, setArticles] = useState([]);
  const [teamUsers, setTeamUsers] = useState([]);

  // 1. Voucher / Discount Form
  const [vShopSlug, setVShopSlug] = useState("");
  const [vShopNameManual, setVShopNameManual] = useState("");
  const [vCatSlug, setVCatSlug] = useState("");
  const [vTitle, setVTitle] = useState("");
  const [vDiscountVal, setVDiscountVal] = useState("10%");
  const [vDiscountLabel, setVDiscountLabel] = useState("Gutschein");
  const [vType, setVType] = useState("code"); // code | deal
  const [vCode, setVCode] = useState("");
  const [vUrl, setVUrl] = useState("");
  const [vDetails, setVDetails] = useState("");
  const [vValidUntil, setVValidUntil] = useState("31. Dezember 2026");
  const [vFeatured, setVFeatured] = useState(false);
  const [vExclusive, setVExclusive] = useState(false);

  // 2. Store Form (Admin only)
  const [storeName, setStoreName] = useState("");
  const [storeLogo, setStoreLogo] = useState("");
  const [storeAffiliateUrl, setStoreAffiliateUrl] = useState("");
  const [storeCat, setStoreCat] = useState("");
  const [storeDesc, setStoreDesc] = useState("");
  const [storeFeatured, setStoreFeatured] = useState(true);

  // 3. Category Form (Admin only)
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  // 4. Hero Banner Form (Admin only)
  const [bannerTitle, setBannerTitle] = useState("");
  const [bannerSubtitle, setBannerSubtitle] = useState("");
  const [bannerImage, setBannerImage] = useState("");
  const [bannerLink, setBannerLink] = useState("/gutscheine");

  // 5. Magazine Form (Admin only)
  const [magTitle, setMagTitle] = useState("");
  const [magCategory, setMagCategory] = useState("");
  const [magSubtitle, setMagSubtitle] = useState("");
  const [magCover, setMagCover] = useState("");
  const [magReadTime, setMagReadTime] = useState("4 Min. Lesezeit");
  const [magShopSlug, setMagShopSlug] = useState("");
  const [magContent, setMagContent] = useState("");
  const [magFeatured, setMagFeatured] = useState(false);

  // 6. Team / User Management Form (Admin only)
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState("collaborator"); // collaborator | admin
  const [showNewUserPass, setShowNewUserPass] = useState(false);

  const isAdmin = currentUser?.role === "admin";

  const notify = (text, type = "success") => {
    setToast({ text, type });
    setTimeout(() => setToast({ text: "", type: "success" }), 4000);
  };

  // Load Firestore data based on role
  const fetchAllData = useCallback(async (role) => {
    setDataLoading(true);
    try {
      const promises = [
        getDocs(collection(db, "voucher_categories")),
        getDocs(collection(db, "voucher_stores")),
        getDocs(collection(db, "vouchers")),
      ];

      if (role === "admin") {
        promises.push(
          getDocs(collection(db, "hero_banners")),
          getDocs(collection(db, "voucher_magazines")),
          getDocs(collection(db, "admin_users"))
        );
      }

      const results = await Promise.all(promises);

      setCategories(
        results[0].docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""))
      );
      setStores(
        results[1].docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""))
      );
      setVouchers(
        results[2].docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort(
            (a, b) => (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0)
          )
      );

      if (role === "admin") {
        setBanners(results[3].docs.map((d) => ({ id: d.id, ...d.data() })));
        setArticles(
          results[4].docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort(
              (a, b) =>
                (b.created_at?.seconds || 0) - (a.created_at?.seconds || 0)
            )
        );
        setTeamUsers(
          results[5].docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (a.email || "").localeCompare(b.email || ""))
        );
      }
    } catch (err) {
      console.error("Load error:", err);
      notify("Fehler beim Laden der Daten.", "error");
    } finally {
      setDataLoading(false);
    }
  }, []);

  // Auth Guard & Role Loader
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/admin/login");
        return;
      }

      try {
        const userSnap = await getDoc(doc(db, "admin_users", user.uid));
        if (!userSnap.exists() || userSnap.data().status === "disabled") {
          await signOut(auth);
          router.replace("/admin/login");
          return;
        }

        const profile = {
          uid: user.uid,
          email: user.email,
          name: userSnap.data().name || user.email,
          role: userSnap.data().role || "collaborator",
        };

        setCurrentUser(profile);
        setActiveTab(profile.role === "admin" ? "overview" : "vouchers");
        setAuthLoading(false);
        await fetchAllData(profile.role);
      } catch (err) {
        console.error("Auth guard error:", err);
        router.replace("/admin/login");
      }
    });

    return () => unsub();
  }, [router, fetchAllData]);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/admin/login");
  };

  // --- HANDLERS ---

  // Add Voucher / Discount (Admin & Collaborator)
  const handleAddVoucher = async (e) => {
    e.preventDefault();
    const selectedStore = stores.find((s) => s.slug === vShopSlug);
    const finalShopName = selectedStore
      ? selectedStore.name
      : vShopNameManual.trim();
    const finalShopSlug = selectedStore
      ? selectedStore.slug
      : makeSlug(finalShopName);

    if (!finalShopName || !vTitle.trim()) {
      notify("Bitte Shop-Name und Titel eingeben.", "error");
      return;
    }

    const finalAffiliateUrl =
      normalizeUrl(vUrl) || normalizeUrl(selectedStore?.affiliate_url) || "#";

    setSaving(true);
    try {
      await addDoc(collection(db, "vouchers"), {
        shop_name: finalShopName,
        shop_slug: finalShopSlug,
        category_slug: vCatSlug || selectedStore?.category_slug || "",
        title: vTitle.trim(),
        discount_value: vDiscountVal.trim() || "10%",
        discount_label:
          vDiscountLabel.trim() || (vType === "code" ? "Gutschein" : "Rabatt"),
        type: vType,
        code: vType === "code" ? vCode.trim().toUpperCase() : "",
        affiliate_url: finalAffiliateUrl,
        details: vDetails.trim(),
        valid_until: vValidUntil.trim() || "31. Dezember 2026",
        is_featured: vFeatured,
        is_exclusive: vExclusive,
        is_verified: true,
        likes: 1,
        dislikes: 0,
        created_by: currentUser.email,
        created_by_role: currentUser.role,
        created_at: serverTimestamp(),
      });

      setVTitle("");
      setVCode("");
      setVUrl("");
      setVDetails("");
      setVShopNameManual("");
      notify("Gutschein / Rabatt erfolgreich veröffentlicht!");
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Gutscheins.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Add Store (Admin only)
  const handleAddStore = async (e) => {
    e.preventDefault();
    if (!isAdmin || !storeName.trim()) return;
    setSaving(true);
    try {
      const cleanAffiliateUrl = normalizeUrl(storeAffiliateUrl);
      await addDoc(collection(db, "voucher_stores"), {
        name: storeName.trim(),
        slug: makeSlug(storeName),
        logo_url: storeLogo.trim(),
        affiliate_url: cleanAffiliateUrl,
        category_slug: storeCat || categories[0]?.slug || "",
        description: storeDesc.trim(),
        is_featured: storeFeatured,
        reviews_count: 100,
        rating: 4.8,
        created_at: serverTimestamp(),
      });
      setStoreName("");
      setStoreLogo("");
      setStoreAffiliateUrl("");
      setStoreDesc("");
      notify("Shop inklusive Affiliate-Link erfolgreich gespeichert!");
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Shops.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Add Category (Admin only)
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!isAdmin || !catName.trim()) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "voucher_categories"), {
        name: catName.trim(),
        slug: makeSlug(catName),
        description: catDesc.trim(),
        created_at: serverTimestamp(),
      });
      setCatName("");
      setCatDesc("");
      notify("Kategorie erfolgreich hinzugefügt!");
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern der Kategorie.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Add Hero Banner (Admin only)
  const handleAddBanner = async (e) => {
    e.preventDefault();
    if (!isAdmin || !bannerTitle.trim()) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "hero_banners"), {
        title: bannerTitle.trim(),
        subtitle: bannerSubtitle.trim(),
        image_url: bannerImage.trim(),
        link: bannerLink.trim() || "/gutscheine",
        created_at: serverTimestamp(),
      });
      setBannerTitle("");
      setBannerSubtitle("");
      setBannerImage("");
      notify("Hero Banner gespeichert!");
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Fehler beim Speichern des Banners.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Add Magazine Article (Admin only)
  const handleAddArticle = async (e) => {
    e.preventDefault();
    if (!isAdmin || !magTitle.trim() || !magCategory.trim()) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "voucher_magazines"), {
        title: magTitle.trim(),
        cover_headline: magTitle.trim(),
        subtitle: magSubtitle.trim(),
        category: magCategory.trim(),
        cover_image: magCover.trim(),
        read_time: magReadTime.trim() || "4 Min. Lesezeit",
        related_shop_slug: magShopSlug.trim().toLowerCase(),
        content: magContent.trim(),
        is_featured: magFeatured,
        created_at: serverTimestamp(),
      });
      setMagTitle("");
      setMagSubtitle("");
      setMagCover("");
      setMagShopSlug("");
      setMagContent("");
      setMagFeatured(false);
      notify("Magazin-Beitrag veröffentlicht!");
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Fehler beim Veröffentlichen.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Add Team User (Admin only)
  const handleAddTeamUser = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;

    if (newUserPassword.length < 6) {
      notify("Passwort muss mindestens 6 Zeichen lang sein.", "error");
      return;
    }

    setSaving(true);
    try {
      const uid = await createTeamAuthAccount(newUserEmail, newUserPassword);

      await setDoc(doc(db, "admin_users", uid), {
        uid,
        name: newUserName.trim() || newUserEmail.split("@")[0],
        email: newUserEmail.trim().toLowerCase(),
        role: newUserRole, // "admin" | "collaborator"
        status: "active",
        created_by: currentUser.email,
        created_at: serverTimestamp(),
      });

      setNewUserName("");
      setNewUserEmail("");
      setNewUserPassword("");
      setNewUserRole("collaborator");
      notify(
        `Benutzer erstellt (${
          newUserRole === "admin" ? "Admin" : "Collaborator"
        }-Zugang)!`
      );
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error("Create user error:", err);
      if (err.code === "auth/email-already-in-use") {
        notify("Diese E-Mail-Adresse wird bereits verwendet.", "error");
      } else if (err.code === "auth/invalid-email") {
        notify("Ungültige E-Mail-Adresse.", "error");
      } else {
        notify("Fehler beim Erstellen: " + (err.message || ""), "error");
      }
    } finally {
      setSaving(false);
    }
  };

  // Change User Role (Admin only)
  const handleToggleUserRole = async (userObj) => {
    if (!isAdmin || userObj.uid === currentUser.uid) return;
    const nextRole = userObj.role === "admin" ? "collaborator" : "admin";
    try {
      await updateDoc(doc(db, "admin_users", userObj.id), { role: nextRole });
      notify(
        `Rolle geändert zu: ${nextRole === "admin" ? "Admin" : "Collaborator"}`
      );
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Rolle konnte nicht geändert werden.", "error");
    }
  };

  // Activate / Disable User (Admin only)
  const handleToggleUserStatus = async (userObj) => {
    if (!isAdmin || userObj.uid === currentUser.uid) return;
    const nextStatus = userObj.status === "disabled" ? "active" : "disabled";
    try {
      await updateDoc(doc(db, "admin_users", userObj.id), {
        status: nextStatus,
      });
      notify(
        nextStatus === "disabled"
          ? "Benutzer deaktiviert (Zugang gesperrt)."
          : "Benutzer wieder aktiviert."
      );
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Status konnte nicht geändert werden.", "error");
    }
  };

  // Delete Item (Admin only)
  const handleDelete = async (colName, id) => {
    if (!isAdmin) return;
    if (!confirm("Eintrag wirklich dauerhaft löschen?")) return;
    try {
      await deleteDoc(doc(db, colName, id));
      notify("Eintrag gelöscht.");
      await fetchAllData(currentUser.role);
    } catch (err) {
      console.error(err);
      notify("Fehler beim Löschen.", "error");
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 mx-auto rounded-xl bg-[#0b1f38] text-[#ff6b00] font-black text-xl flex items-center justify-center animate-pulse">
            %
          </div>
          <p className="text-sm font-bold text-[#0b1f38]">
            Dashboard wird geladen...
          </p>
        </div>
      </div>
    );
  }

  // Navigation items strictly filtered by role
  const navItems = isAdmin
    ? [
        { id: "overview", label: "Übersicht" },
        { id: "vouchers", label: `Gutscheine & Rabatte (${vouchers.length})` },
        { id: "stores", label: `Shops (${stores.length})` },
        { id: "categories", label: `Kategorien (${categories.length})` },
        { id: "banners", label: `Hero Banners (${banners.length})` },
        { id: "magazine", label: `Magazin (${articles.length})` },
        { id: "users", label: `Benutzer & Team (${teamUsers.length})` },
      ]
    : [{ id: "vouchers", label: `Gutscheine & Rabatte (${vouchers.length})` }];

  const safeActiveTab = isAdmin ? activeTab : "vouchers";

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-[#0b1f38] flex flex-col lg:flex-row font-sans">
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#0b1f38] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#ff6b00] flex items-center justify-center font-black">
            %
          </div>
          <span className="font-black text-lg">Gutschify</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg"
        >
          {mobileMenuOpen ? "Schließen" : "Menü"}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "flex" : "hidden"
        } lg:flex lg:w-72 bg-[#0b1f38] text-white flex-col shrink-0`}
      >
        <div className="hidden lg:flex items-center gap-3 p-6 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-[#ff6b00] flex items-center justify-center font-black text-xl">
            %
          </div>
          <div>
            <h1 className="font-black text-xl leading-none">Gutschify</h1>
            <p className="text-[11px] text-slate-300 mt-1">
              {isAdmin ? "Admin Control Panel" : "Collaborator Portal"}
            </p>
          </div>
        </div>

        {/* Logged-in User Badge */}
        <div className="mx-4 mt-4 p-3.5 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs font-bold text-white truncate">
            {currentUser?.name}
          </p>
          <p className="text-[11px] text-slate-300 truncate">
            {currentUser?.email}
          </p>
          <span
            className={`inline-block mt-2 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
              isAdmin
                ? "bg-[#ff6b00] text-white"
                : "bg-sky-500/20 text-sky-300 border border-sky-400/30"
            }`}
          >
            {isAdmin ? "Admin (Vollzugriff)" : "Collaborator (Gutscheine)"}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition ${
                safeActiveTab === item.id
                  ? "bg-[#ff6b00] text-white shadow-md"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/gutscheine"
            target="_blank"
            className="block w-full text-center bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 rounded-xl transition"
          >
            Live-Website öffnen ↗
          </Link>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500/20 hover:bg-red-600 text-red-200 hover:text-white text-xs font-bold py-2.5 rounded-xl transition"
          >
            Abmelden (Logout)
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Status Toast */}
          {toast.text && (
            <div
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md ${
                toast.type === "error" ? "bg-red-600" : "bg-emerald-600"
              }`}
            >
              {toast.text}
            </div>
          )}

          {/* TAB: OVERVIEW (Admin Only) */}
          {isAdmin && safeActiveTab === "overview" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black">Dashboard Übersicht</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Live-Daten aus Firebase Firestore
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Gutscheine & Rabatte", count: vouchers.length, tab: "vouchers" },
                  { label: "Shops", count: stores.length, tab: "stores" },
                  { label: "Kategorien", count: categories.length, tab: "categories" },
                  { label: "Team & Benutzer", count: teamUsers.length, tab: "users" },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    onClick={() => setActiveTab(stat.tab)}
                    className="bg-white p-5 rounded-2xl border border-slate-200 text-left hover:border-[#ff6b00] transition"
                  >
                    <p className="text-xs font-bold text-slate-500">{stat.label}</p>
                    <p className="text-3xl font-black text-[#0b1f38] mt-1.5">
                      {dataLoading ? "..." : stat.count}
                    </p>
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="font-black text-base mb-3">Schnellzugriff</h3>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => setActiveTab("vouchers")}
                    className="bg-[#ff6b00] hover:bg-[#e66000] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    + Gutschein / Rabatt hinzufügen
                  </button>
                  <button
                    onClick={() => setActiveTab("users")}
                    className="bg-[#0b1f38] hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    + Neuen Collaborator / Admin anlegen
                  </button>
                  <button
                    onClick={() => setActiveTab("stores")}
                    className="bg-slate-100 hover:bg-slate-200 text-[#0b1f38] text-xs font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    + Neuen Shop anlegen
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: VOUCHERS & DISCOUNTS (Admin + Collaborator) */}
          {safeActiveTab === "vouchers" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black">Gutscheine & Rabatte</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isAdmin
                      ? "Gutscheincodes und Rabatt-Angebote verwalten."
                      : "Collaborator-Modus: Sie können neue Gutscheine und Rabatte hinzufügen."}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Add Voucher & Discount Form */}
                <form
                  onSubmit={handleAddVoucher}
                  className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
                >
                  <h3 className="font-black text-base">
                    Neuen Gutschein / Rabatt hinzufügen
                  </h3>

                  {stores.length > 0 ? (
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Shop auswählen
                      </label>
                      <select
                        value={vShopSlug}
                        onChange={(e) => {
                          const slug = e.target.value;
                          setVShopSlug(slug);
                          const found = stores.find((s) => s.slug === slug);
                          if (found?.affiliate_url && !vUrl.trim()) {
                            setVUrl(found.affiliate_url);
                          }
                        }}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="">-- Shop aus Liste wählen --</option>
                        {stores.map((s) => (
                          <option key={s.id} value={s.slug}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : null}

                  {!vShopSlug && (
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Oder Shop-Name manuell eingeben *
                      </label>
                      <input
                        type="text"
                        required={!vShopSlug}
                        value={vShopNameManual}
                        onChange={(e) => setVShopNameManual(e.target.value)}
                        placeholder="z.B. Allpowers"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Kategorie
                    </label>
                    <select
                      value={vCatSlug}
                      onChange={(e) => setVCatSlug(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                    >
                      <option value="">-- Automatisch / Wählen --</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Titel (Gutschein oder Rabatt) *
                    </label>
                    <input
                      type="text"
                      required
                      value={vTitle}
                      onChange={(e) => setVTitle(e.target.value)}
                      placeholder="z.B. 15% Rabatt auf das gesamte Sortiment"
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
                        value={vDiscountVal}
                        onChange={(e) => setVDiscountVal(e.target.value)}
                        placeholder="15% oder 25€"
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Label
                      </label>
                      <input
                        type="text"
                        value={vDiscountLabel}
                        onChange={(e) => setVDiscountLabel(e.target.value)}
                        placeholder="Gutschein / Rabatt"
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Typ
                      </label>
                      <select
                        value={vType}
                        onChange={(e) => setVType(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                      >
                        <option value="code">Gutscheincode (Voucher)</option>
                        <option value="deal">Rabatt / Deal (ohne Code)</option>
                      </select>
                    </div>
                    {vType === "code" && (
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Rabattcode
                        </label>
                        <input
                          type="text"
                          value={vCode}
                          onChange={(e) => setVCode(e.target.value)}
                          placeholder="SAVE15"
                          className="w-full px-3 py-2 text-sm font-mono uppercase border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Affiliate / Shop Link
                    </label>
                    <input
                      type="url"
                      value={vUrl}
                      onChange={(e) => setVUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Bedingungen / Details
                    </label>
                    <textarea
                      rows={2}
                      value={vDetails}
                      onChange={(e) => setVDetails(e.target.value)}
                      placeholder="z.B. Gültig ab 50€ Mindestbestellwert"
                      className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Gültig bis
                    </label>
                    <input
                      type="text"
                      value={vValidUntil}
                      onChange={(e) => setVValidUntil(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={vFeatured}
                        onChange={(e) => setVFeatured(e.target.checked)}
                      />
                      Top Empfehlung
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={vExclusive}
                        onChange={(e) => setVExclusive(e.target.checked)}
                      />
                      Exklusiv
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving ? "Speichert..." : "+ Gutschein / Rabatt veröffentlichen"}
                  </button>
                </form>

                {/* Vouchers List */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                  <h3 className="font-black text-base">
                    Aktuelle Gutscheine & Rabatte ({vouchers.length})
                  </h3>
                  {dataLoading ? (
                    <p className="text-xs text-slate-400">Lädt...</p>
                  ) : vouchers.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      Noch keine Gutscheine vorhanden.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {vouchers.map((v) => (
                        <div
                          key={v.id}
                          className="py-3 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-black uppercase bg-orange-100 text-[#ff6b00] px-2 py-0.5 rounded">
                                {v.discount_value}
                              </span>
                              <span className="font-extrabold text-xs text-[#0b1f38]">
                                {v.shop_name}
                              </span>
                              {v.code ? (
                                <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded font-bold">
                                  {v.code}
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">
                                  Rabatt-Deal
                                </span>
                              )}
                            </div>
                            <p className="font-bold text-sm mt-1 truncate">
                              {v.title}
                            </p>
                            {v.created_by && (
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                Hinzugefügt von: {v.created_by}
                              </p>
                            )}
                          </div>
                          {isAdmin && (
                            <button
                              onClick={() => handleDelete("vouchers", v.id)}
                              className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition shrink-0"
                            >
                              Löschen
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: STORES (Admin Only) */}
          {isAdmin && safeActiveTab === "stores" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddStore}
                className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 h-fit"
              >
                <h2 className="font-black text-base">Neuen Shop anlegen</h2>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Shop-Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder="z.B. Allpowers"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Logo URL (optional)
                  </label>
                  <input
                    type="url"
                    value={storeLogo}
                    onChange={(e) => setStoreLogo(e.target.value)}
                    placeholder="https://.../logo.png"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Affiliate-Link (optional)
                  </label>
                  <input
                    type="url"
                    value={storeAffiliateUrl}
                    onChange={(e) => setStoreAffiliateUrl(e.target.value)}
                    placeholder="https://partner-shop.de/?ref=gutschify"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Kategorie
                  </label>
                  <select
                    value={storeCat}
                    onChange={(e) => setStoreCat(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white outline-none focus:border-[#ff6b00]"
                  >
                    <option value="">-- Kategorie wählen --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Beschreibung
                  </label>
                  <input
                    type="text"
                    value={storeDesc}
                    onChange={(e) => setStoreDesc(e.target.value)}
                    placeholder="z.B. Powerstations & Solarmodule"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={storeFeatured}
                    onChange={(e) => setStoreFeatured(e.target.checked)}
                  />
                  Auf Startseite (Beliebte Shops) anzeigen
                </label>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-bold text-sm py-3 rounded-xl transition"
                >
                  {saving ? "Speichert..." : "+ Shop speichern"}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h2 className="font-black text-base">Alle Shops ({stores.length})</h2>
                <div className="divide-y divide-slate-100">
                  {stores.map((s) => (
                    <div
                      key={s.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-sm">{s.name}</p>
                        <p className="text-xs text-slate-400">
                          Slug: {s.slug} • Kategorie: {s.category_slug || "—"}
                        </p>
                        {s.affiliate_url && (
                          <p className="text-[11px] text-[#ff6b00] truncate mt-0.5">
                            Affiliate: {s.affiliate_url}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => handleDelete("voucher_stores", s.id)}
                        className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition shrink-0"
                      >
                        Löschen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: CATEGORIES (Admin Only) */}
          {isAdmin && safeActiveTab === "categories" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddCategory}
                className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 h-fit"
              >
                <h2 className="font-black text-base">Neue Kategorie anlegen</h2>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Kategorie-Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="z.B. Elektronik & Technik"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Kurzbeschreibung
                  </label>
                  <input
                    type="text"
                    value={catDesc}
                    onChange={(e) => setCatDesc(e.target.value)}
                    placeholder="z.B. Powerstations, TVs & Gadgets"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-bold text-sm py-3 rounded-xl transition"
                >
                  {saving ? "Speichert..." : "+ Kategorie speichern"}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h2 className="font-black text-base">
                  Alle Kategorien ({categories.length})
                </h2>
                <div className="divide-y divide-slate-100">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-bold text-sm">{cat.name}</p>
                        <p className="text-xs text-slate-400">
                          Slug: {cat.slug}{" "}
                          {cat.description ? `• ${cat.description}` : ""}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete("voucher_categories", cat.id)}
                        className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
                      >
                        Löschen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: HERO BANNERS (Admin Only) */}
          {isAdmin && safeActiveTab === "banners" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddBanner}
                className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
              >
                <h2 className="font-black text-base">Neues Hero Banner</h2>
                <input
                  type="text"
                  required
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                  placeholder="Banner Titel *"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <input
                  type="text"
                  value={bannerSubtitle}
                  onChange={(e) => setBannerSubtitle(e.target.value)}
                  placeholder="Untertitel"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <input
                  type="text"
                  value={bannerImage}
                  onChange={(e) => setBannerImage(e.target.value)}
                  placeholder="Bild URL (z.B. /banner (1).webp oder https://...)"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <input
                  type="text"
                  value={bannerLink}
                  onChange={(e) => setBannerLink(e.target.value)}
                  placeholder="Ziel-Link (z.B. /gutscheine/allpowers)"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-bold text-sm py-3 rounded-xl transition"
                >
                  {saving ? "Speichert..." : "+ Banner hinzufügen"}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h2 className="font-black text-base">
                  Alle Hero Banners ({banners.length})
                </h2>
                <div className="divide-y divide-slate-100">
                  {banners.map((b) => (
                    <div
                      key={b.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-bold text-sm">{b.title}</p>
                        <p className="text-xs text-slate-400">
                          {b.subtitle || b.image_url}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete("hero_banners", b.id)}
                        className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
                      >
                        Löschen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: MAGAZINE (Admin Only) */}
          {isAdmin && safeActiveTab === "magazine" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddArticle}
                className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5 h-fit"
              >
                <h2 className="font-black text-base">Magazin-Beitrag erstellen</h2>
                <input
                  type="text"
                  required
                  value={magCategory}
                  onChange={(e) => setMagCategory(e.target.value)}
                  placeholder="Kategorie * (z.B. Spartipps, Technik)"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <input
                  type="text"
                  required
                  value={magTitle}
                  onChange={(e) => setMagTitle(e.target.value)}
                  placeholder="Artikel-Titel *"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <input
                  type="text"
                  value={magSubtitle}
                  onChange={(e) => setMagSubtitle(e.target.value)}
                  placeholder="Kurzbeschreibung"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <input
                  type="url"
                  value={magCover}
                  onChange={(e) => setMagCover(e.target.value)}
                  placeholder="Titelbild URL (https://...)"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={magReadTime}
                    onChange={(e) => setMagReadTime(e.target.value)}
                    placeholder="4 Min. Lesezeit"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                  <input
                    type="text"
                    value={magShopSlug}
                    onChange={(e) => setMagShopSlug(e.target.value)}
                    placeholder="Shop-Slug (optional)"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  value={magContent}
                  onChange={(e) => setMagContent(e.target.value)}
                  placeholder="Vollständiger Artikeltext *"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                />
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={magFeatured}
                    onChange={(e) => setMagFeatured(e.target.checked)}
                  />
                  Als Titelstory hervorheben
                </label>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm py-3 rounded-xl transition"
                >
                  {saving ? "Veröffentlicht..." : "+ Beitrag veröffentlichen"}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h2 className="font-black text-base">
                  Alle Beiträge ({articles.length})
                </h2>
                <div className="divide-y divide-slate-100">
                  {articles.map((a) => (
                    <div
                      key={a.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-black uppercase bg-orange-50 text-[#ff6b00] px-2 py-0.5 rounded">
                          {a.category}
                        </span>
                        <p className="font-bold text-sm mt-1 truncate">{a.title}</p>
                      </div>
                      <button
                        onClick={() => handleDelete("voucher_magazines", a.id)}
                        className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition shrink-0"
                      >
                        Löschen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: USERS & TEAM MANAGEMENT (Admin Only) */}
          {isAdmin && safeActiveTab === "users" && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-black">Benutzer & Team verwalten</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Neue Admins oder Collaborators mit E-Mail, Passwort und
                  Zugriffsrechten anlegen.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Add User Form */}
                <form
                  onSubmit={handleAddTeamUser}
                  className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 h-fit"
                >
                  <h3 className="font-black text-base">Neuen Benutzer anlegen</h3>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      placeholder="z.B. Ali Khan"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      E-Mail-Adresse *
                    </label>
                    <input
                      type="email"
                      required
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder="team@gutschify.de"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Passwort * (mind. 6 Zeichen)
                    </label>
                    <div className="relative">
                      <input
                        type={showNewUserPass ? "text" : "password"}
                        required
                        minLength={6}
                        value={newUserPassword}
                        onChange={(e) => setNewUserPassword(e.target.value)}
                        placeholder="Mindestens 6 Zeichen"
                        className="w-full px-3.5 py-2.5 pr-20 text-sm border border-slate-200 rounded-xl outline-none focus:border-[#ff6b00]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewUserPass((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-500"
                      >
                        {showNewUserPass ? "Verbergen" : "Anzeigen"}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      Zugriffsrechte (Rolle) *
                    </label>
                    <div className="space-y-2">
                      <label
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                          newUserRole === "collaborator"
                            ? "border-[#ff6b00] bg-orange-50/50"
                            : "border-slate-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value="collaborator"
                          checked={newUserRole === "collaborator"}
                          onChange={() => setNewUserRole("collaborator")}
                          className="mt-1"
                        />
                        <div>
                          <p className="text-sm font-bold">Collaborator</p>
                          <p className="text-[11px] text-slate-500">
                            Darf nur neue Gutscheine & Rabatte hinzufügen (kein
                            Löschen, keine Benutzer- oder Shop-Verwaltung).
                          </p>
                        </div>
                      </label>

                      <label
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                          newUserRole === "admin"
                            ? "border-[#0b1f38] bg-slate-50"
                            : "border-slate-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value="admin"
                          checked={newUserRole === "admin"}
                          onChange={() => setNewUserRole("admin")}
                          className="mt-1"
                        />
                        <div>
                          <p className="text-sm font-bold">Admin (Vollzugriff)</p>
                          <p className="text-[11px] text-slate-500">
                            Voller Zugriff auf alle Bereiche inkl. Benutzer,
                            Shops, Kategorien und Löschen.
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-[#0b1f38] hover:bg-[#ff6b00] text-white font-bold text-sm py-3 rounded-xl transition disabled:opacity-50"
                  >
                    {saving ? "Wird erstellt..." : "+ Benutzer hinzufügen"}
                  </button>
                </form>

                {/* Users List */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                  <h3 className="font-black text-base">
                    Registrierte Team-Mitglieder ({teamUsers.length})
                  </h3>

                  {teamUsers.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      Noch keine Benutzer vorhanden.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {teamUsers.map((u) => {
                        const isSelf = u.uid === currentUser?.uid;
                        const isDisabled = u.status === "disabled";
                        return (
                          <div
                            key={u.id}
                            className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-bold text-sm truncate">
                                  {u.name || "Team Member"}
                                </p>
                                {isSelf && (
                                  <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                    Du
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 truncate">
                                {u.email}
                              </p>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span
                                  className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                                    u.role === "admin"
                                      ? "bg-[#0b1f38] text-white"
                                      : "bg-sky-100 text-sky-800"
                                  }`}
                                >
                                  {u.role === "admin" ? "Admin" : "Collaborator"}
                                </span>
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                    isDisabled
                                      ? "bg-red-100 text-red-700"
                                      : "bg-emerald-100 text-emerald-700"
                                  }`}
                                >
                                  {isDisabled ? "Gesperrt" : "Aktiv"}
                                </span>
                              </div>
                            </div>

                            {!isSelf && (
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  onClick={() => handleToggleUserRole(u)}
                                  className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-[#0b1f38] px-3 py-1.5 rounded-lg transition"
                                >
                                  Zu {u.role === "admin" ? "Collaborator" : "Admin"}
                                </button>
                                <button
                                  onClick={() => handleToggleUserStatus(u)}
                                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                                    isDisabled
                                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                      : "bg-red-50 text-red-600 hover:bg-red-100"
                                  }`}
                                >
                                  {isDisabled ? "Aktivieren" : "Sperren"}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}