"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  getDocs,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // Agar user pehle se logged in aur active hai toh seedha dashboard bhej do
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userSnap = await getDoc(doc(db, "admin_users", user.uid));
          if (userSnap.exists() && userSnap.data().status !== "disabled") {
            router.replace("/admin/dashboard");
            return;
          }
        } catch (err) {
          console.error("Session check error:", err);
        }
      }
      setCheckingSession(false);
    });

    return () => unsub();
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const user = cred.user;
      const userRef = doc(db, "admin_users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        if (userData.status === "disabled") {
          await signOut(auth);
          setError("Ihr Zugang wurde vom Administrator deaktiviert.");
          setLoading(false);
          return;
        }
        router.push("/admin/dashboard");
        return;
      }

      // First-time setup: Agar admin_users collection bilkul khali ho toh
      // pehle login karne wale owner ko automatically Super Admin bana do
      const allUsersSnap = await getDocs(collection(db, "admin_users"));
      if (allUsersSnap.empty) {
        await setDoc(userRef, {
          uid: user.uid,
          name: "Main Admin",
          email: user.email,
          role: "admin",
          status: "active",
          created_by: "system",
          created_at: serverTimestamp(),
        });
        router.push("/admin/dashboard");
        return;
      }

      // Agar admin_users mein record nahi hai toh block kar do
      await signOut(auth);
      setError("Kein gültiger Admin- oder Collaborator-Zugang gefunden.");
    } catch (err) {
      console.error("Login error:", err);
      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/user-not-found"
      ) {
        setError("E-Mail oder Passwort ist falsch.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Zu viele Versuche. Bitte kurz warten und erneut versuchen.");
      } else {
        setError("Anmeldung fehlgeschlagen: " + (err.message || "Unbekannter Fehler"));
      }
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 mx-auto rounded-xl bg-[#0b1f38] text-[#ff6b00] font-black text-xl flex items-center justify-center animate-pulse">
            %
          </div>
          <p className="text-sm font-bold text-[#0b1f38]">Sitzung wird geprüft...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200/70 overflow-hidden">
        {/* Header */}
        <div className="bg-[#0b1f38] p-8 text-center relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/5" />
          <div className="flex justify-center items-center gap-3 mb-2 relative z-10">
            <div className="bg-[#ff6b00] text-white font-black text-2xl rounded-xl w-11 h-11 flex items-center justify-center shadow-lg">
              %
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Gutschify
            </h1>
          </div>
          <p className="text-slate-300 text-xs font-semibold tracking-wider uppercase">
            Admin & Collaborator Login
          </p>
        </div>

        {/* Form */}
        <div className="p-7 sm:p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold px-4 py-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                E-Mail-Adresse
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gutschify.de"
                className="w-full px-4 py-3 bg-slate-50 text-[#0b1f38] text-sm font-medium rounded-xl border border-slate-200 outline-none focus:bg-white focus:border-[#ff6b00] focus:ring-2 focus:ring-[#ff6b00]/20 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Passwort
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-20 bg-slate-50 text-[#0b1f38] text-sm font-medium rounded-xl border border-slate-200 outline-none focus:bg-white focus:border-[#ff6b00] focus:ring-2 focus:ring-[#ff6b00]/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-[#0b1f38]"
                >
                  {showPass ? "Verbergen" : "Anzeigen"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm py-3.5 rounded-xl transition shadow-lg shadow-orange-500/20 disabled:opacity-60"
            >
              {loading ? "Wird angemeldet..." : "Sicher anmelden"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}