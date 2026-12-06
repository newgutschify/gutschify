"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("products");
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // States
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [loadingData, setLoadingData] = useState(true);

  // Products Tab States
  const [productsList, setProductsList] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "", brand: "", price: "", discount_badge: "", description: "", rating: "", affiliate_url: "", image_url: "", category: "Fashion"
  });

  // CSV Upload Ref
  const csvInputRef = useRef(null);

  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("admin_logged_in");
    const email = localStorage.getItem("admin_email");
    if (!isLoggedIn) {
      router.push("/admin/login");
    } else {
      setAdminEmail(email);
      setIsAuthChecking(false);
      fetchRealData();
      fetchProducts();
    }
  }, [router]);

  const fetchRealData = async () => {
    setLoadingData(true);
    try {
      const { count: prodCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
      if (prodCount !== null) setTotalProducts(prodCount);
      const { count: clicksCount, error: clicksError } = await supabase.from('clicks').select('*', { count: 'exact', head: true });
      if (!clicksError) setTotalClicks(clicksCount || 0);
    } catch (error) {}
    setLoadingData(false);
  };

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false }).limit(10);
    if (!error && data) setProductsList(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_logged_in");
    localStorage.removeItem("admin_email");
    router.push("/admin/login");
  };

  // --- Add Single Product ---
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const oldPrice = parseFloat(formData.price) + (parseFloat(formData.price) * (parseFloat(formData.discount_badge) / 100 || 0.2));
      const newProductData = {
        ...formData,
        price: parseFloat(formData.price),
        old_price: oldPrice,
      };

      const { error } = await supabase.from('products').insert([newProductData]);
      if (error) throw error;
      
      setFormData({ title: "", brand: "", price: "", discount_badge: "", description: "", rating: "", affiliate_url: "", image_url: "", category: "Fashion" });
      fetchProducts();
      fetchRealData();
    } catch (error) {
      alert("❌ Error saving product: " + error.message);
    }
    setIsSaving(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- CSV Upload Logic ---
  const handleCSVClick = () => {
    csvInputRef.current.click(); // Hidden input ko trigger karega
  };

  const handleCSVChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`✅ CSV File "${file.name}" selected!\nNext Step: Is file ko Supabase mein parse karwane ka backend logic lagana hai.`);
      // TODO: Add PapaParse or custom CSV processing logic here
    }
  };

  if (isAuthChecking) return <div className="min-h-screen bg-slate-50 dark:bg-slate-900"></div>;

  const icons = {
    dashboard: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"></path></svg>,
    products: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>,
    users: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>,
    blog: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>,
    seo: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>,
    upload: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
  };

  const renderDashboardTab = () => (
    <div className="space-y-8 animate-fade-in pb-12 relative z-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">System Analytics</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Real-time overview of your platform.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#151E32] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wider">TOTAL PRODUCTS</p>
          <h3 className="text-4xl font-black text-slate-900 dark:text-white mt-2">{totalProducts}</h3>
        </div>
        <div className="bg-white dark:bg-[#151E32] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wider">TOTAL CLICKS</p>
          <h3 className="text-4xl font-black text-slate-900 dark:text-white mt-2">{totalClicks}</h3>
        </div>
        <div className="bg-white dark:bg-[#151E32] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wider">ACTIVE USERS</p>
          <h3 className="text-4xl font-black text-slate-900 dark:text-white mt-2">2 <span className="text-sm text-green-500 font-medium ml-2">Online</span></h3>
        </div>
      </div>
    </div>
  );

  const renderProductsTab = () => (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Products Engine</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">Add, manage, and track your affiliate catalog seamlessly.</p>
        </div>
        {/* --- UPLOAD CSV BUTTON SECTION --- */}
        <div className="flex items-center gap-3">
          <input 
            type="file" 
            accept=".csv" 
            ref={csvInputRef} 
            onChange={handleCSVChange} 
            className="hidden" 
          />
          <button 
            onClick={handleCSVClick} 
            className="flex items-center gap-2 bg-slate-800 dark:bg-slate-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors"
          >
            {icons.upload} Upload CSV File
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-[#151E32] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-3">
            <span className="p-2 bg-orange-50 dark:bg-orange-500/10 text-[#ff6b00] rounded-lg">{icons.products}</span>
            Publish Single Product
          </h3>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Product Name</label>
              <input required name="title" value={formData.title} onChange={handleChange} placeholder="Nike Air Max" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Brand</label>
              <input required name="brand" value={formData.brand} onChange={handleChange} placeholder="Nike" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Price (€)</label>
              <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} placeholder="99.99" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Discount (%)</label>
              <input name="discount_badge" value={formData.discount_badge} onChange={handleChange} placeholder="25" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all">
                <option>Fashion</option><option>Home & Garden</option><option>Elektronik</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Rating</label>
              <input type="number" step="0.1" max="5" name="rating" value={formData.rating} onChange={handleChange} placeholder="4.5" className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Affiliate Target URL</label>
              <input required type="url" name="affiliate_url" value={formData.affiliate_url} onChange={handleChange} placeholder="https://amazon.de/..." className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Cover Image URL</label>
              <input required type="url" name="image_url" value={formData.image_url} onChange={handleChange} placeholder="https://unsplash.com/..." className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Description</label>
              <textarea rows="3" name="description" value={formData.description} onChange={handleChange} placeholder="Product features..." className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[#ff6b00] focus:border-transparent outline-none transition-all"></textarea>
            </div>
            <div className="md:col-span-2 pt-2">
               <button type="submit" disabled={isSaving} className="w-full bg-[#ff6b00] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-[#e66000] hover:shadow-lg hover:shadow-[#ff6b00]/20 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed">
                 {isSaving ? "Syncing..." : "Add Product"}
               </button>
            </div>
          </form>
        </div>
        <div className="bg-white dark:bg-[#151E32] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col transition-colors">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 uppercase tracking-wider flex justify-between items-center">
            Recent Entries
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded text-xs">Live</span>
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3">
            {productsList.length === 0 ? (
              <p className="text-slate-400 text-sm text-center mt-10">No products found.</p>
            ) : (
              productsList.map((product) => (
                <div key={product.id} className="flex gap-3 items-center p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-[#0B1120] transition cursor-default">
                  <img src={product.image_url} alt="" className="w-12 h-12 object-cover rounded bg-slate-100 dark:bg-slate-800" />
                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{product.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">€{product.price} • {product.category}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBlogTab = () => (
    <div className="space-y-6 animate-fade-in relative z-10 max-w-5xl mx-auto pb-12">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Blog & Content Engine</h2>
      <div className="bg-white dark:bg-[#151E32] rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Article Title</label>
            <input type="text" placeholder="Top 10 Deals in Germany..." className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#ff6b00] outline-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Article Content</label>
            <textarea rows="6" placeholder="Write your full blog post here..." className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#ff6b00] outline-none"></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="button" className="w-full bg-[#ff6b00] text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all">Publish to Website</button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderTeamTab = () => (
    <div className="space-y-6 animate-fade-in relative z-10 max-w-4xl mx-auto pb-12">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Team Access Control</h2>
      <div className="bg-white dark:bg-[#151E32] rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Team Member Email</label>
            <input type="email" placeholder="member@gutschify.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#ff6b00] outline-none" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Temporary Password</label>
            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#ff6b00] outline-none" />
          </div>
          <div className="md:col-span-2">
            <button type="button" className="w-full bg-[#0B1F38] dark:bg-slate-700 text-white py-4 rounded-xl font-bold hover:bg-[#ff6b00] transition-colors">Add Team Member</button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderSEOTab = () => (
    <div className="space-y-6 animate-fade-in relative z-10 max-w-4xl mx-auto pb-12">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">SEO Configuration</h2>
      <div className="bg-white dark:bg-[#151E32] rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
        <form className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Site Name Format</label>
            <input type="text" placeholder="Gutschify | {Page Name}" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#ff6b00] outline-none" />
          </div>
          <div>
            <button type="button" className="w-full bg-[#0B1F38] dark:bg-slate-700 text-white py-4 rounded-xl font-bold hover:bg-[#ff6b00] transition-colors">Save Settings</button>
          </div>
        </form>
      </div>
    </div>
  );

  // --- THE ULTIMATE DARK MODE FIX: Wrapper Div ---
  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="flex h-screen bg-slate-50 dark:bg-[#0B1120] font-sans overflow-hidden transition-colors duration-200 text-slate-900 dark:text-slate-100">
        
        {/* SIDEBAR */}
        <div className="w-64 bg-white dark:bg-[#151E32] border-r border-slate-200 dark:border-slate-800 flex flex-col z-20 transition-colors">
          <div className="h-16 px-6 flex items-center border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#ff6b00] flex items-center justify-center text-white font-bold text-lg leading-none">%</div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">Gutschify</span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 px-3">Main Menu</p>
            {[
              { id: "dashboard", label: "Analytics", icon: icons.dashboard },
              { id: "products", label: "Products", icon: icons.products },
              { id: "blog", label: "Blog Posts", icon: icons.blog },
              { id: "users", label: "Team Access", icon: icons.users },
              { id: "seo", label: "SEO Config", icon: icons.seo },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all ${activeTab === tab.id ? "bg-[#ff6b00] text-white shadow-md shadow-orange-500/20" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"}`}>
                <span className={activeTab === tab.id ? "text-white" : "text-slate-400"}>{tab.icon}</span>
                <span className="text-sm">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 flex flex-col h-screen relative z-10">
          
          {/* HEADER */}
          <header className="h-16 bg-white dark:bg-[#151E32] border-b border-slate-200 dark:border-slate-800 px-8 flex justify-between items-center transition-colors sticky top-0 z-30">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
               Admin / <span className="text-slate-900 dark:text-white capitalize">{activeTab}</span>
            </div>
            
            <div className="flex items-center gap-5">
              {/* --- 100% WORKING TOGGLE --- */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                className="relative inline-flex items-center h-7 rounded-full w-14 transition-colors focus:outline-none bg-slate-200 dark:bg-slate-700 shadow-inner border border-slate-300 dark:border-slate-600"
              >
                <span className={`inline-block w-5 h-5 transform bg-white rounded-full transition duration-300 ease-in-out shadow-sm ${isDarkMode ? 'translate-x-8' : 'translate-x-1'}`} />
                <span className="absolute left-1.5 text-[11px]">☀️</span>
                <span className="absolute right-1.5 text-[11px]">🌙</span>
              </button>
              
              <div className="flex items-center gap-3 border-l border-slate-200 dark:border-slate-700 pl-5">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-none">Super Admin</p>
                  <p className="text-xs text-slate-500 mt-1">{adminEmail || 'admin@gutschify'}</p>
                </div>
                <button onClick={handleLogout} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                </button>
              </div>
            </div>
          </header>

          {/* TAB RENDERING */}
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-[1200px] mx-auto">
              {activeTab === "dashboard" && renderDashboardTab()}
              {activeTab === "products" && renderProductsTab()}
              {activeTab === "blog" && renderBlogTab()}
              {activeTab === "users" && renderTeamTab()}
              {activeTab === "seo" && renderSEOTab()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}