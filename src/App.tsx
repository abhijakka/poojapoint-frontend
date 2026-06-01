import React, { useState, useEffect, useRef } from "react";
import { 
  Search, 
  Menu, 
  User, 
  Heart, 
  ShoppingCart, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Timer, 
  Package, 
  ShieldCheck, 
  Smile, 
  Mail, 
  Info,
  Sparkles,
  ChevronRight as ArrowRight,
  MapPin,
  Flame,
  Plus,
  ArrowRight as EastIcon
} from "lucide-react";

import { Product, CartItem } from "./types";
import { PRODUCTS } from "./data";
import ProductCard from "./components/ProductCard";
import ProductDetailModal from "./components/ProductDetailModal";
import CartDrawer from "./components/CartDrawer";
import FavoritesDrawer from "./components/FavoritesDrawer";
import SignModal from "./components/SignModal";

export default function App() {
  // Application State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  
  // UI States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSignOpen, setIsSignOpen] = useState(false);
  
  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Deals countdown timer (4 hours 22 minutes 15 seconds initial)
  const [timerSeconds, setTimerSeconds] = useState(4 * 3600 + 22 * 60 + 15);

  const productGridRef = useRef<HTMLDivElement>(null);

  // Countdown effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 22 * 60 + 15));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Favorites operations
  const handleToggleFavorite = (productId: string) => {
    const match = PRODUCTS.find((p) => p.id === productId);
    if (!match) return;

    setFavorites((prevFavs) => {
      const exists = prevFavs.some((p) => p.id === productId);
      if (exists) {
        return prevFavs.filter((p) => p.id !== productId);
      } else {
        return [...prevFavs, match];
      }
    });
  };

  const handleMoveToCart = (product: Product) => {
    handleAddToCart(product, 1);
    handleToggleFavorite(product.id); // Remove from favorites
    setIsFavoritesOpen(false);
    setIsCartOpen(true);
  };

  // User Profile Sign In
  const handleLogin = (name: string) => {
    setCurrentUser(name);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Newsletter Submit handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => setNewsletterSubscribed(false), 4000);
  };

  // Product Filtering Engine
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.subcategory && product.subcategory.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Featured sections helpers
  const bestSellers = filteredProducts.filter((p) => p.isBestSeller);
  const newArrivals = filteredProducts.filter((p) => p.isNewArrival);
  const dealsOfTheDay = PRODUCTS.filter((p) => p.isDealOfTheDay);
  const recentFinds = PRODUCTS.filter((p) => p.recentFind);

  // Auto scroll helpers
  const handleScrollToAltars = (categoryName?: string) => {
    if (categoryName) {
      setSelectedCategory(categoryName);
    }
    setTimeout(() => {
      productGridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="bg-[#fdfbf7] min-h-screen text-[#1c1b18] font-sans antialiased">
      
      {/* 1. TOAST NOTIFICATION FOR NEWSLETTER */}
      {newsletterSubscribed && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#8a5100] text-white py-3 px-5 rounded-2xl shadow-xl flex items-center gap-3 animate-slide-up text-xs font-bold font-mono border border-[#ffdcbd]/20">
          <Sparkles className="w-4 h-4 text-[#ffdcbd] animate-pulse" />
          <span>Pranam! Subscription of prosperity successfully activated!</span>
        </div>
      )}

      {/* 2. THE EDITORIAL HEADER */}
      <nav className="w-full sticky top-0 z-40 bg-[#fdfbf7]/90 backdrop-blur-md border-b border-[#e2d1c3]/30 tracking-tight shadow-sm">
        <div className="flex items-center justify-between px-8 py-4 max-w-[1440px] mx-auto w-full gap-6">
          
          {/* Logo Brand */}
          <div 
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="text-xl md:text-2xl font-black tracking-tighter text-[#1a1c1c] uppercase shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
          >
            Zenith Marketplace
          </div>

          {/* Center search engine */}
          <div className="flex-grow max-w-2xl hidden md:flex items-center bg-white rounded-2xl border border-[#e2d1c3]/30 focus-within:border-[#8a5100]/50 transition-all shadow-sm px-2">
            <button className="px-4 py-2 text-[#554434] flex items-center gap-1 border-r border-[#e2d1c3]/20 hover:text-[#8a5100] transition-colors bg-transparent">
              <span className="text-xs font-black uppercase tracking-wider">{selectedCategory}</span>
            </button>
            <div className="relative flex-grow flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 bg-transparent border-none focus:ring-0 text-sm placeholder:text-[#554434]/40 font-semibold"
                placeholder="Search for Crystals, Incense, Meditation, Brass Idols..."
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 p-1 hover:bg-[#f1ede7] rounded-full text-xs"
                >
                  ✕
                </button>
              )}
            </div>
            <button className="bg-gradient-to-br from-[#8a5100] to-[#ff9900] p-2.5 rounded-xl text-white hover:opacity-90 transition-all active:scale-95 m-1">
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* User Account/Sign actions panel */}
          <div className="flex items-center gap-6 shrink-0 font-sans">
            
            {/* Account dropdown button trigger */}
            <div 
              onClick={() => setIsSignOpen(true)}
              className="hidden lg:flex flex-col text-[#554434] cursor-pointer hover:text-[#8a5100] transition-colors relative"
            >
              <span className="text-[9px] uppercase font-bold tracking-[0.1em] opacity-60">
                {currentUser ? `Pranam,` : "Hello, Sign in"}
              </span>
              <span className="text-xs font-black flex items-center gap-1">
                {currentUser ? currentUser : "Account & Lists"} 
                <span className="text-[10px]">▼</span>
              </span>
            </div>

            {/* Favorites Heart */}
            <div 
              onClick={() => setIsFavoritesOpen(true)}
              className="relative cursor-pointer hover:scale-105 transition-transform p-1.5"
              title="View Favorites"
            >
              <Heart className={`w-5 h-5 text-[#554434] ${favorites.length > 0 ? "fill-red-500 text-red-500" : ""}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-[#8a5100] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-[#fdfbf7]">
                  {favorites.length}
                </span>
              )}
            </div>

            {/* Shopping Cart button trigger */}
            <div 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2.5 cursor-pointer bg-[#ff9900]/10 px-4 py-2 rounded-2xl border border-[#ff9900]/20 hover:bg-[#ff9900]/20 transition-all group shrink-0"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-[#8a5100]" />
                {cart.length > 0 && (
                  <span className="absolute -top-3 -right-3 bg-[#8a5100] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-[#fdfbf7]">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-black text-[#8a5100] text-xs tracking-wider uppercase">Cart</span>
            </div>
          </div>
        </div>

        {/* Categories Horizontal Chip Menu */}
        <div className="bg-[#f7f4f0]/60 border-t border-[#e2d1c3]/20">
          <div className="max-w-[1440px] mx-auto px-8 py-2.5 flex items-center gap-6 overflow-x-auto hide-scrollbar whitespace-nowrap">
            <button 
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className={`flex items-center gap-1.5 font-bold text-xs tracking-wide uppercase transition-colors ${
                selectedCategory === "All" && !searchQuery
                  ? "text-[#8a5100]"
                  : "text-[#554434] hover:text-[#8a5100]"
              }`}
            >
              <Menu className="w-4 h-4 shrink-0" /> All Categories
            </button>
            
            {["Crystals", "Incense", "Meditation", "Books", "Statues", "Temple Decor", "Ayurveda"].map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setSearchQuery(""); }}
                className={`text-xs tracking-wider uppercase font-black pb-0.5 border-b-2 transition-all ${
                  selectedCategory === cat && !searchQuery
                    ? "border-[#8a5100] text-[#8a5100]"
                    : "border-transparent text-[#554434]/70 hover:text-[#8a5100]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 3. MAIN CONTAINER */}
      <main className="max-w-[1440px] mx-auto pb-24 px-4 sm:px-8">
        
        {/* Search Result Header if query is active */}
        {(searchQuery || selectedCategory !== "All") && (
          <div className="py-6 border-b border-[#e2d1c3]/30 mb-8 flex items-center justify-between">
            <div className="text-sm">
              Filtering by:{" "}
              {selectedCategory !== "All" && (
                <span className="bg-[#8a5100]/10 text-[#8a5100] px-3 py-1 rounded-full font-bold mx-1">
                  Category: {selectedCategory}
                </span>
              )}
              {searchQuery && (
                <span className="bg-[#00668a]/10 text-[#00668a] px-3 py-1 rounded-full font-bold mx-1">
                  Search: "{searchQuery}"
                </span>
              )}
              <span className="text-gray-400 font-mono ml-2">({filteredProducts.length} items found)</span>
            </div>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-bold text-red-500 hover:underline uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* 4. HEROSIDER EDITORIAL BANNER */}
        <section className="relative h-[340px] sm:h-[480px] lg:h-[520px] w-full overflow-hidden my-8 rounded-3xl shadow-xl flex items-center">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[12s] hover:scale-[1.03]" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAHh72AH6sXP-ayulzsUfAPnCsw7rJXq7jAUDan35E05JFEDU2Hr9xVOyd8xfekaF7r9GBBJcvgLFrQs1nNXteBGnxGVUk2bvevGRudCIWZR-LkF12Dr4fhZjGosSeBeeNZF1BSvwKc8LZO0EfNiaww4opJRlx2fj9eul3T69vjp5ET59_EO_t8jeLgCxVolhthrDS_o-m1udrzcWI7J5-9HUMv8VippcqLneIwwbpY0H_3TUcFNV8t50UVm1eTf3oRNsF3lrkS5VHE')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#fdfbf7]/95 via-[#fdfbf7]/65 to-transparent"></div>
          
          <div className="relative z-10 w-full max-w-2xl px-8 sm:px-16 flex flex-col justify-center">
            <span className="flex items-center gap-2 text-[#8a5100] font-black tracking-[0.2em] uppercase text-[10px] mb-4 sm:mb-6">
              <span className="w-8 h-[1.5px] bg-[#8a5100]"></span>
              Limited Season Offer
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1c1b18] leading-[1.12] mb-6 tracking-tighter">
              Diwali Essentials: <br className="hidden sm:block"/>
              <span className="text-[#8a5100] italic font-serif font-black">Light Up Your Home</span>
            </h1>
            <p className="text-[#554434] text-sm sm:text-base mb-8 leading-relaxed font-semibold opacity-85">
              Discover curated collections of solid brass idols, slow-burn bamboo-free sandalwood incense, and hand-beaten copper diyas to invite peace.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => handleScrollToAltars()}
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-white font-black rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all text-[10px] uppercase tracking-widest"
              >
                Shop Festival Edit
              </button>
              <button 
                onClick={() => handleScrollToAltars("All")}
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-[#e2d1c3]/60 backdrop-blur-sm text-[#1c1b18] font-black rounded-2xl hover:bg-[#e2d1c3]/90 transition-all text-[10px] uppercase tracking-widest"
              >
                View Collections
              </button>
            </div>
          </div>
        </section>

        {/* 5. HORIZONTAL INCENSE FRAGRANCES CAROUSEL */}
        <section className="mb-20 mt-12 bg-white rounded-3xl p-8 border border-[#e2d1c3]/20 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1c1b18] tracking-tight mb-1">
                Fragrances For Divine Experiences
              </h2>
              <div className="h-[3px] w-14 bg-[#8a5100] rounded-full"></div>
            </div>
            <p className="text-xs text-[#554434]/60 font-medium">Click tags to filter natural aromatics</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Category 1 */}
            <div 
              onClick={() => { setSelectedCategory("Incense"); setSearchQuery("Mysore Sandalwood"); }}
              className="group cursor-pointer bg-[#fdfbf7] p-4 rounded-2xl border border-transparent hover:border-[#8a5100]/20 transition-all text-center flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 relative p-1 border border-[#e2d1c3]/30 bg-white">
                <span className="absolute top-0 right-0 bg-yellow-500 text-white text-[8px] px-1.5 py-0.5 rounded font-black uppercase">Dry</span>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD35PPTPRlUmgAlMG0IrTbysePf82WV4WXJCYKaiyRK8-lbL_o00tIgbUZcZk0J6VgxDDtcuJ8X1AM-fOakFuexuRJO95OnYwi4iNzNVdtSCfPxjaADSfOI3v0aEABQI0QQI9xguS2dVkPjM112SoKrIyQviOeyIBUh_yrXyXvw0kZYIy0oxffxe533N-AYIBKsiHhe9RBRWpiK7AINHx4PD6HMa_LnmQonghSOGC2oQoowM_Fg20Olm1U66fX5jEi4opb93oUduMFz" 
                  alt="Mysore Sandalwood" 
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-black text-[#1c1b18] group-hover:text-[#8a5100] tracking-wide transition-colors">Mysore Incense</span>
            </div>

            {/* Category 2 */}
            <div 
              onClick={() => { setSelectedCategory("Incense"); setSearchQuery("Himalayan Cedar"); }}
              className="group cursor-pointer bg-[#fdfbf7] p-4 rounded-2xl border border-transparent hover:border-[#8a5100]/20 transition-all text-center flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 relative p-1 border border-[#e2d1c3]/30 bg-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSO2s10glF6dezc4SM79WqkGzzuNaDMnxM22L97V3nX3Z9yk7zq5VGBUDTvMQYjj3FYIxmfzyoPxKOlp81pp4yzNlHSHBzqyGFOUlv6NxX_ZwA8ndptU-ljaXQ1V6cSXGvoin8U9xt4A_b5M71_9jr9I1yS1yhkxDI7guVnQ5Fl5or3VpLN2eA4yq6YurQtoyNZpwRULkUitWfNj1hINcv4tp61J18GRtnT9m2KfExv8lLBeW8_bpYl0vmktSX_29RUODEaXHmnnGH" 
                  alt="Himalayan Cedar" 
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-black text-[#1c1b18] group-hover:text-[#8a5100] tracking-wide transition-colors">Cedar dhoop</span>
            </div>

            {/* Category 3 */}
            <div 
              onClick={() => { setSelectedCategory("Temple Decor"); setSearchQuery("Kit"); }}
              className="group cursor-pointer bg-[#fdfbf7] p-4 rounded-2xl border border-transparent hover:border-[#8a5100]/20 transition-all text-center flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 relative p-1 border border-[#e2d1c3]/30 bg-white">
                <span className="absolute top-0 right-0 bg-[#8a5100] text-white text-[8px] px-1.5 py-0.5 rounded font-black uppercase">Promo</span>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhIfwjV_zZoO-aKGaSOEeLwicblJmV4pOK_fSbI12EdYZMeT1WxeaaHuOls84cwyHufJvFKVtB5HmXtcU_6odfvcB2qaFzLPjK1ujfsiWv0wIkwymQwU_nPdpKo8f-YGathAeLwSpR3HhSgy3LzLnvX9fNC5L_snVanVBJqzPRG_yX5ITYEImr3Jkbh7pqVknsg64scGr3X_CMqQXLUFzRoB9aOQRKf8gZIi3roKrDjWkemIdRhbMsMjlhCHgLLkfbSCaXLugW-Gav" 
                  alt="Complete puja setups" 
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-black text-[#1c1b18] group-hover:text-[#8a5100] tracking-wide transition-colors">Complete Puja Sets</span>
            </div>

            {/* Category 4 */}
            <div 
              onClick={() => { setSelectedCategory("Incense"); setSearchQuery("Bambooless"); }}
              className="group cursor-pointer bg-[#fdfbf7] p-4 rounded-2xl border border-transparent hover:border-[#8a5100]/20 transition-all text-center flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 relative p-1 border border-[#e2d1c3]/30 bg-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB728l_pRhKokguPDrmZ8bGNrrFUhlbPRYdNoBg19Q-AAStAwKJIUD75YF0PI6lYiOYQDTXYlvqznvlnsCs79HxL9hSqmvmKUMI5pR7AXvj77ciS2kAyK4DJZnK__PEH_eKipViTR9XQKgXAsKVyvxAcvtf4TcyiMAgOil8VrnoNZVTX0uq9_Xqp1PWfljikH86YTKRDdgGh-cEWS4pN2-8OHZE_J-Bo06eebOVmEBzXOFCDEwaSypH_oPe0_yp3rAE8AR-R3BObtIN" 
                  alt="Organic bamboo free" 
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-black text-[#1c1b18] group-hover:text-[#8a5100] tracking-wide transition-colors">Bambooless Pure</span>
            </div>
          </div>
        </section>

        {/* 6. BENTO CATEGORY SECTIONS (SACRED IDOLS & MURTI) */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Big Feature: Statues & Ganesha */}
            <div className="lg:col-span-2 bg-gradient-to-br from-[#fffcf5] to-[#f7f2e9] p-8 rounded-3xl border border-[#8a5100]/20 shadow-sm flex flex-col justify-between min-h-[500px]">
              <div>
                <h2 className="text-3xl font-light tracking-[0.2em] uppercase text-[#1c1b18] mb-3">
                  Sacred Idols <span className="text-[#8a5100] italic font-serif font-bold">&amp;</span> Murti
                </h2>
                <p className="text-[#554434] text-[10px] font-black tracking-widest opacity-70 uppercase mb-8">
                  Artisanal brass and solid marble statues for your home alter shrine
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {/* Item 1 */}
                  <div 
                    onClick={() => {
                      const match = PRODUCTS.find(p => p.id === "glassmask-ganesha");
                      if (match) setSelectedProduct(match);
                    }}
                    className="space-y-3 cursor-pointer text-center group"
                  >
                    <div className="aspect-[4/5] bg-white rounded-2xl overflow-hidden p-4 shadow-sm border-b-4 border-[#8a5100]/20 group-hover:border-[#8a5100] transition-all">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAS2mEHJnDgEViHCPePpL-UD90sKMqly0GK5wXgMwZLwkjZSFdhMw5eIPOY3RD7Prose9tO-Dbw52GNT_fLju3nt874Fjre9NqQZRk3zjOmN3WJpL5n9f5l-ZuhpuhJaksWoNFxSkXLumTrCA7EWiVQ8PTdGrAHKT_Uosut1FLcIsRiYIlqA9eXdVB-h2Rckcmdb97FonlHj7kvMGCscBJh2KRAV61VJymDUHjPkT65QlElXQ5ZCKfVNhOPXTlIrz9vdazq6cL1CrWJ" 
                        alt="Brass Ganesha" 
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-[10px] font-black tracking-[0.15em] text-[#554434]/80 uppercase block group-hover:text-[#8a5100]">
                      Brass Ganesha
                    </span>
                  </div>

                  {/* Item 2 */}
                  <div 
                    onClick={() => {
                      const match = PRODUCTS.find(p => p.id === "marble-krishna");
                      if (match) setSelectedProduct(match);
                    }}
                    className="space-y-3 cursor-pointer text-center group"
                  >
                    <div className="aspect-[4/5] bg-white rounded-2xl overflow-hidden p-4 shadow-sm border-b-4 border-[#8a5100]/20 group-hover:border-[#8a5100] transition-all">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsEpmcYgXjWu6Bsf2Myy4MbHL_uMpc7x_w2mUsRSh8AyLuZsHo6IWfNzrY3hQCslqAVhLwSNCyPUOqBSZWM8eKnLDpjC3Jk3sOV84Ts0Mzrzfbj-dqoZbErb8nFJDE6V5PLWDtGa161ppFK3blvU5Y3pzH7EIToYcPmdIZXAsMhUL38usQhKA4LHL_55RsAj-dwYJxkx8aAbfCFmfl1Ncu4aE_oSQ6-bOEod-tIpR0qgrVwwI0eXsOuKrbzHVmD2ROtPQNslT6AwhV" 
                        alt="Marble Krishna" 
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-[10px] font-black tracking-[0.15em] text-[#554434]/80 uppercase block group-hover:text-[#8a5100]">
                      Marble Krishna
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button 
                  onClick={() => handleScrollToAltars("Statues")}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#8a5100]/10 border border-[#8a5100]/30 text-[#8a5100] text-[10px] font-black tracking-widest uppercase rounded-xl hover:bg-[#8a5100] hover:text-white transition-all"
                >
                  Explore All Idols <EastIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Stack Card: Mysore Sandalwood Dhoop */}
            <div className="bg-white p-6 rounded-3xl border border-[#e2d1c3]/20 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
              <h3 className="text-lg font-black text-[#1c1b18] mb-4">Premium Incense</h3>
              <div className="flex-grow bg-[#f7f4f0] rounded-2xl overflow-hidden mb-4 aspect-[4/3] relative">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD35PPTPRlUmgAlMG0IrTbysePf82WV4WXJCYKaiyRK8-lbL_o00tIgbUZcZk0J6VgxDDtcuJ8X1AM-fOakFuexuRJO95OnYwi4iNzNVdtSCfPxjaADSfOI3v0aEABQI0QQI9xguS2dVkPjM112SoKrIyQviOeyIBUh_yrXyXvw0kZYIy0oxffxe533N-AYIBKsiHhe9RBRWpiK7AINHx4PD6HMa_LnmQonghSOGC2oQoowM_Fg20Olm1U66fX5jEi4opb93oUduMFz" 
                  alt="Mysore sticks" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <ul className="text-xs space-y-2.5 font-bold text-[#554434] mb-6">
                <li>• Pure, slow-burning wood powders</li>
                <li>• No synthetic fragrances added</li>
                <li>• Mysore Sandalwood aroma</li>
              </ul>
              <button 
                onClick={() => { setSelectedCategory("Incense"); handleScrollToAltars(); }}
                className="text-[#8a5100] hover:text-[#653a00] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 justify-start bg-transparent border-none p-0 text-left cursor-pointer"
              >
                Shop All Incense <EastIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right Stack Card: Complete Kits */}
            <div className="bg-white p-6 rounded-3xl border border-[#e2d1c3]/20 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
              <h3 className="text-lg font-black text-[#1c1b18] mb-4">Ritual Sets</h3>
              <div className="flex-grow bg-[#f7f4f0] rounded-2xl overflow-hidden mb-4 aspect-[4/3]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhIfwjV_zZoO-aKGaSOEeLwicblJmV4pOK_fSbI12EdYZMeT1WxeaaHuOls84cwyHufJvFKVtB5HmXtcU_6odfvcB2qaFzLPjK1ujfsiWv0wIkwymQwU_nPdpKo8f-YGathAeLwSpR3HhSgy3LzLnvX9fNC5L_snVanVBJqzPRG_yX5ITYEImr3Jkbh7pqVknsg64scGr3X_CMqQXLUFzRoB9aOQRKf8gZIi3roKrDjWkemIdRhbMsMjlhCHgLLkfbSCaXLugW-Gav" 
                  alt="Kits overview" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[11px] font-bold text-[#554434]/70 uppercase tracking-widest leading-relaxed mb-6">
                Complete kits for daily rituals, Vedic havans, and festive offerings.
              </p>
              <button 
                onClick={() => { setSelectedCategory("Temple Decor"); setSearchQuery("Kit"); handleScrollToAltars(); }}
                className="text-[#8a5100] hover:text-[#653a00] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 justify-start bg-transparent border-none p-0 text-left cursor-pointer mt-auto"
              >
                View Puja Kits <EastIcon className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </section>

        {/* 7. BEST SELLERS & DYNAMIC PRODUCTS DISPLAY */}
        <section ref={productGridRef} className="mb-20 pt-12">
          {/* Section banner */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#e2d1c3]/30 pb-4 mb-8 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1c1b18] tracking-tight">
                Recommended Divine Sanctuary Stock
              </h2>
              <p className="text-xs text-[#554434] font-semibold mt-1">
                Displaying authentic spiritual products based on selected parameters
              </p>
            </div>
            <div className="flex gap-2">
              <span className="text-xs font-black text-[#8a5100] bg-[#8a5100]/5 py-1 px-3 rounded-full border border-[#8a5100]/15">
                {filteredProducts.length} items listed
              </span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-3xl border border-[#e2d1c3]/20">
              <Info className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-[#1c1b18]">No products match filter values</h3>
              <p className="text-xs text-[#554434]/60 max-w-sm mx-auto mt-1 mb-5">
                We couldn't find items with your current tags. Click Reset Filters below to explore all Ganesha idols, crystals, and incense logs.
              </p>
              <button
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                className="px-5 py-2 text-xs font-bold bg-[#8a5100] text-white uppercase rounded-xl hover:bg-[#653a00]"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((p) => (
                <ProductCard 
                  key={p.id}
                  product={p}
                  onSelect={(prod) => setSelectedProduct(prod)}
                  onAddToCart={(prod) => handleAddToCart(prod, 1)}
                  isFavorite={favorites.some(f => f.id === p.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          )}
        </section>

        {/* 8. POOJA SAMAGRI FEATURE PRESENTATION SHOWCASE */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Box: Pooja Samagri overview details */}
            <div className="lg:col-span-2 bg-[#fdfaf5] p-8 sm:p-12 border border-[#8a5100]/15 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#8a5100]/5 blur-[100px] rounded-full -mr-32 -mt-32"></div>
              
              <div className="relative z-10 max-w-md">
                <span className="text-[#8a5100] italic font-serif text-2xl font-bold mb-3 block">
                  Pooja Samagri
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-[#1c1b18] leading-tight mb-5 tracking-tight">
                  Handcrafted <br/>
                  <span className="text-[#8a5100] italic">Sacred Ritual</span> Items
                </h2>
                <p className="text-[#554434]/70 text-xs sm:text-sm font-semibold mb-8 leading-relaxed">
                  Elevate your daily home ritual altar with our hand-beaten bronze lamps, Ayurvedic powders, and single-harvest pure dhoop cones prepared under Vedic sound frequencies.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => { setSelectedCategory("Temple Decor"); handleScrollToAltars(); }}
                    className="px-6 py-3.5 bg-[#8a5100] hover:bg-[#653a00] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl"
                  >
                    Explore Collection
                  </button>
                  <button 
                    onClick={() => {
                      const match = PRODUCTS.find(p => p.id === "samagri-kit");
                      if (match) setSelectedProduct(match);
                    }}
                    className="px-6 py-3.5 bg-white border border-[#e2d1c3]/40 text-[#554434] hover:bg-neutral-50 text-[10px] font-black uppercase tracking-widest rounded-2xl"
                  >
                    Inspect Kit
                  </button>
                </div>
              </div>

              <div className="relative mt-8 md:mt-0 flex-shrink-0 w-full md:w-1/2 flex items-center justify-center">
                <div className="relative w-64 aspect-square">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhIfwjV_zZoO-aKGaSOEeLwicblJmV4pOK_fSbI12EdYZMeT1WxeaaHuOls84cwyHufJvFKVtB5HmXtcU_6odfvcB2qaFzLPjK1ujfsiWv0wIkwymQwU_nPdpKo8f-YGathAeLwSpR3HhSgy3LzLnvX9fNC5L_snVanVBJqzPRG_yX5ITYEImr3Jkbh7pqVknsg64scGr3X_CMqQXLUFzRoB9aOQRKf8gZIi3roKrDjWkemIdRhbMsMjlhCHgLLkfbSCaXLugW-Gav" 
                    alt="Samagri Plate" 
                    className="w-full h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500 rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#8a5100]/10 blur-3xl rounded-full -z-10"></div>
                </div>
              </div>
            </div>

            {/* Right Stack Area */}
            <div className="grid grid-rows-2 gap-8">
              
              {/* stack item 1: Aarti Diya */}
              <div className="bg-white p-6 rounded-3xl border border-[#e2d1c3]/20 shadow-sm relative overflow-hidden flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all">
                <div className="relative z-10 max-w-[60%]">
                  <span className="text-[#8a5100] italic font-serif text-lg font-bold block mb-1">Aarti Diya</span>
                  <div className="h-[1px] w-12 bg-[#8a5100]/20 mb-3"></div>
                  <h3 className="text-base sm:text-lg font-black text-[#1c1b18] mb-4">Artisanal Copper Lamps</h3>
                  <button 
                    onClick={() => { setSelectedCategory("Crystals"); setSearchQuery("Pancha Pradeep"); handleScrollToAltars(); }}
                    className="inline-flex items-center gap-1 bg-transparent border-none text-[10px] font-black uppercase text-[#8a5100] hover:underline"
                  >
                    Shop Now <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn2lZrYN-04jc7qs6_1EhtuSiYEjUhqFZWI1iJMSNesNbO7BnNRwLoymoJoQVeccGbUaUaJG-1HwT0wy1g2-Lii15UlffS_SX0AL1MCB5d9ugorkD65tlvPMnjIBICp9LP-J2WjjXngPbGFAbPXNifcRdM_FeHNRJbYN9_Q1oLgRLt6rPqXlk54Cn8bpHgjkhqmutKUqDB5-nRn53gAGkdb2juUXcq9eMZP_gb9YtEn8roQjJLDbFvvmTSDkKeKxGSYeicvqssuiyO" 
                  alt="Copper Diya" 
                  className="absolute bottom-2 right-2 w-28 h-28 object-contain group-hover:scale-110 transition-transform duration-500 rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* stack item 2: Herbal / Kumkum Powders */}
              <div className="bg-white p-6 rounded-3xl border border-[#e2d1c3]/20 shadow-sm relative overflow-hidden flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all">
                <div className="relative z-10 max-w-[60%]">
                  <span className="text-[#8a5100] italic font-serif text-lg font-bold block mb-1">Pure Essence</span>
                  <div className="h-[1px] w-12 bg-[#8a5100]/20 mb-3"></div>
                  <h3 className="text-base sm:text-lg font-black text-[#1c1b18] mb-4">Ayurvedic Powders</h3>
                  <button 
                    onClick={() => { setSelectedCategory("Ayurveda"); handleScrollToAltars(); }}
                    className="inline-flex items-center gap-1 bg-transparent border-none text-[10px] font-black uppercase text-[#8a5100] hover:underline"
                  >
                    View Powders <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi4_VItiYl1k9Th2dDo930cTQsyQznZrguW2Dh0I-3EW8xmYBsVOXFAPpGNXC5XGLWOEa0QMKGJ3OyVV-O3kKyEbStjPfo0I6LA56BDa_yhSTm0V33vDBER2IHf4RRZeY5m0rxCTTgD364fZvrFrPBDjfm1CuhfT2G-k8edLW8TDoUzTN22ZBacHAcfI9R4o3syvKvGeC4YADdmos0AuNWwHhg2c3yTB2NUcwjvVKofTCiOXzTGil5YOzM6du5INX0d-BzLYHCJH1f" 
                  alt="Ayurvedic dusts" 
                  className="absolute bottom-2 right-2 w-28 h-28 object-contain group-hover:scale-110 transition-transform duration-500 rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

            </div>
          </div>
        </section>

        {/* 9. DEALS OF THE DAY / RECENT FINDS FOOTPRINT */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Daily Havan Deals (Large) */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[#fffcf5] to-[#fbf7f0] border border-[#ff9900]/20 p-8 rounded-3xl relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-[80px] rounded-full -mr-20 -mt-20"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
              <h2 className="text-xl sm:text-2xl font-black text-[#1c1b18] tracking-tight flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500 animate-pulse" /> Deals of the Day
              </h2>
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-2xl border border-red-200 text-xs font-black uppercase tracking-wider font-mono">
                <Timer className="w-4 h-4 text-red-600 animate-pulse" />
                <span>Ends in {formatTimer(timerSeconds)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {dealsOfTheDay.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className="bg-white p-4 rounded-2xl border border-[#e2d1c3]/30 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-video w-full rounded-xl overflow-hidden mb-4 bg-gray-100">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] font-black bg-red-100 text-red-700 px-2.5 py-0.5 rounded uppercase tracking-wider mb-2 inline-block">
                      {p.dealDiscount || "Hot promo"}
                    </span>
                    <h4 className="text-xs font-bold text-[#1c1b18] line-clamp-1 mb-1">{p.name}</h4>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-sm font-black text-[#8a5100]">₹{p.price.toLocaleString("en-IN")}</span>
                      {p.originalPrice && (
                        <span className="text-[10px] text-gray-400 line-through font-bold">₹{p.originalPrice.toLocaleString("en-IN")}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Spotted logs */}
          <div className="bg-white p-6 rounded-3xl border border-[#e2d1c3]/20 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-black text-[#1c1b18] mb-6 tracking-tight">Recent Finds</h2>
              <div className="space-y-6">
                {recentFinds.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => setSelectedProduct(p)}
                    className="flex gap-4 items-center group cursor-pointer"
                  >
                    <div className="w-16 h-16 bg-[#f7f4f0] rounded-xl overflow-hidden shadow-sm shrink-0">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <span className="text-[9px] font-black text-[#8a5100] uppercase tracking-widest block mb-0.5">
                        {p.subcategory || p.category}
                      </span>
                      <h4 className="text-xs font-bold text-[#1c1b18] truncate group-hover:text-[#8a5100] transition-colors">
                        {p.name}
                      </h4>
                      <p className="text-xs font-black text-[#554434]/60 mt-0.5">
                        ₹{p.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#8a5100] transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick trust seal */}
            <div className="bg-[#fdfaf5] p-3.5 rounded-2xl border border-[#e2d1c3]/30 text-[10px] text-[#554434]/70 font-semibold leading-relaxed mt-6">
              💡 <b>Did you know?</b> Copper oil lamps naturally filter indoor dust and encourage a relaxing, steady sleep-friendly atmosphere. High-gauge castings stay bright for generations.
            </div>
          </div>

        </section>

      </main>

      {/* 10. BRONZE-TONE GOURMET FOOTER */}
      <footer className="py-16 px-4 sm:px-8 border-t border-[#e2d1c3]/20 bg-[#f7f3ed]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1 */}
            <div>
              <h5 className="font-black text-[#1c1b18] text-base mb-6">Get to Know Us</h5>
              <ul className="space-y-3.5 text-xs font-semibold text-[#554434]/80">
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">About Our Sanctuary</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Biodegradable Sourcing</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Craft Artisans Portal</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Affiliate Rewards</a></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h5 className="font-black text-[#1c1b18] text-base mb-6">Customer Care</h5>
              <ul className="space-y-3.5 text-xs font-semibold text-[#554434]/80">
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Dispatches &amp; Delivery</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Returns &amp; Cancellations</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Altar Setup Consultation</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Vedic Help Center</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h5 className="font-black text-[#1c1b18] text-base mb-6">Legal Frameworks</h5>
              <ul className="space-y-3.5 text-xs font-semibold text-[#554434]/80">
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Privacy Charter</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Conditions of Sale</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">E-Wastage &amp; Brass Recycling</a></li>
                <li><a href="#" className="hover:text-[#8a5100] hover:underline">Sacred Gift Card Terms</a></li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h5 className="font-black text-[#1c1b18] text-base mb-4">Sacred Newsletter</h5>
              <p className="text-xs text-[#554434] mb-6 leading-relaxed">
                Sign up to receive festive discounts, astrological calendar dates, and aromatic coupon codes.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="flex rounded-xl overflow-hidden border border-[#e2d1c3]/30 bg-white focus-within:border-[#8a5100]/50 transition-all shadow-sm">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-transparent border-none text-xs px-4 py-3 focus:ring-0 placeholder:text-gray-400 font-semibold"
                  placeholder="name@shrine.com"
                  required
                />
                <button 
                  type="submit"
                  className="bg-[#8a5100] text-white px-5 text-xs font-black hover:bg-[#653a00] transition-colors uppercase tracking-wider grow-0 shrink-0"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Bottom attribution rules */}
          <div className="pt-8 border-t border-[#e2d1c3]/20 flex flex-col md:flex-row items-center justify-between gap-6 text-center text-xs">
            <div className="font-extrabold text-[#1c1b18]">Zenith Precision Merchant</div>
            <div className="text-[#554434]/70">© 2026 Zenith Precision Merchant. All rights reserved. Sourced under Vedic Integrity.</div>
            <div className="flex gap-4 text-xs font-bold text-[#554434]/70">
              <span className="hover:text-[#8a5100] cursor-pointer">English (INR)</span>
              <span>•</span>
              <span className="hover:text-[#8a5100] cursor-pointer font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-green-600" /> Secure Server Node
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* 11. MODAL DIALOGS CORE PORTALS */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(prod, qty) => {
            handleAddToCart(prod, qty);
          }}
          isFavorite={favorites.some((f) => f.id === selectedProduct.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {/* Cart Side Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* Favorites Wishlist Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFavorite={handleToggleFavorite}
        onMoveToCart={handleMoveToCart}
      />

      {/* Sign In / Account modal drawer */}
      <SignModal
        isOpen={isSignOpen}
        onClose={() => setIsSignOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

    </div>
  );
}
