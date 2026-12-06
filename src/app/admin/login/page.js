"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (secretKey !== "GUTSCHIFY TEAM") {
      setError("❌ Secret Key ghalat hai. Aap team member nahi hain!");
      setLoading(false);
      return;
    }

    const isSuperAdmin = email === "Umair@developer.com" && password === "Arooj7896001";
    const isNormalAdmin = email === "info@shahzaibexpert.pro" && password === "Shahzain7896001";

    if (isSuperAdmin || isNormalAdmin) {
      localStorage.setItem("admin_logged_in", "true");
      localStorage.setItem("admin_email", email);
      
      alert(`✅ Welcome ${isSuperAdmin ? "Super Admin (Umair)" : "Admin (Shahzaib)"}!`);
      router.push("/admin/dashboard");
    } else {
      setError("❌ Email ya Password ghalat hai.");
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center p-4">
      {/* Modern Login Card */}
      <div className="bg-white w-full max-w-md rounded-[1.5rem] shadow-[0_20px_50px_rgba(11,31,56,0.1)] overflow-hidden transform transition-all duration-300">
        
        {/* Header - Gutschify Theme */}
        <div className="bg-[#0b1f38] p-10 text-center relative overflow-hidden">
          {/* Background subtle decoration */}
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-5"></div>
          
          <div className="flex justify-center items-center gap-3 mb-3 relative z-10">
            {/* Logo Icon */}
            <div className="bg-gradient-to-tr from-[#ff6b00] to-[#ff8c00] text-white font-black text-2xl rounded-xl w-12 h-12 flex items-center justify-center shadow-lg">
              %
            </div>
            {/* Logo Text */}
            <h1 className="text-4xl font-extrabold text-white tracking-tight">
              Gutschify
            </h1>
          </div>
          <p className="text-blue-200 text-sm font-medium tracking-wide">SECURE ADMIN PORTAL</p>
        </div>

        {/* Form Section */}
        <div className="p-8 sm:p-10">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 text-center border border-red-200 font-medium flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-[#ff6b00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@domain.com"
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 text-gray-900 placeholder-gray-500 font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-[#ff6b00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 text-gray-900 placeholder-gray-500 font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Secret Security Key Field */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Team Security Key
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <input
                  type="password"
                  required
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="Enter Secret Key"
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 text-gray-900 placeholder-gray-500 font-medium rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#ff6b00] to-[#ff8c00] hover:from-[#e66000] hover:to-[#ff7b00] text-white font-bold text-lg py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl mt-2 flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </>
              ) : (
                "Secure Login"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}