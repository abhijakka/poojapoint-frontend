import React, { useState } from "react";
import { Star, Heart, Share2, ShoppingCart } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string;
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ProductCard({
  product,
  onSelect,
  onAddToCart,
  isFavorite,
  onToggleFavorite
}: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => {
      setIsAdding(false);
    }, 800);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/product/${product.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  // Render yellow star components
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 fill-[#ff9900] text-[#ff9900] shrink-0" />
        );
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative w-3.5 h-3.5">
            <Star className="absolute w-3.5 h-3.5 text-gray-300 shrink-0" />
            <div className="absolute overflow-hidden w-1/2">
              <Star className="w-3.5 h-3.5 fill-[#ff9900] text-[#ff9900] shrink-0" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 text-gray-300 shrink-0" />
        );
      }
    }
    return stars;
  };

  return (
    <div
      onClick={() => onSelect(product)}
      className="bg-white p-5 rounded-3xl border border-[#e2d1c3]/20 hover:border-[#8a5100]/20 transition-all duration-300 flex flex-col group cursor-pointer hover:shadow-xl hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      <div className="aspect-square bg-[#f1ede7] rounded-2xl overflow-hidden mb-5 relative">
        {/* Promotion Badges */}
        {product.isBestSeller && (
          <span className="absolute top-3 left-3 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-white text-[9px] px-3 py-1 font-black uppercase rounded-lg shadow-md z-10 tracking-wider">
            Best Seller
          </span>
        )}
        {!product.isBestSeller && product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-gradient-to-br from-[#00668a] to-[#04beff] text-white text-[9px] px-3 py-1 font-black uppercase rounded-lg shadow-md z-10 tracking-wider">
            New Arrival
          </span>
        )}
        {hasDiscount && (
          <span className="absolute bottom-3 left-3 bg-red-600 text-white text-[10px] px-2.5 py-0.5 font-bold uppercase rounded-md z-10">
            -{discountPercent}% OFF
          </span>
        )}

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />

        {/* Quick Operations Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product.id);
            }}
            className="p-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md hover:bg-[#8a5100] hover:text-white text-[#554434] transition-colors"
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-md hover:bg-[#8a5100] hover:text-white text-[#554434] transition-colors relative"
            title="Copy Share Link"
          >
            {copied ? (
              <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-neutral-800 text-white text-[9px] font-bold px-2 py-1 rounded whitespace-nowrap">
                Copied!
              </span>
            ) : null}
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <span className="text-[10px] text-[#8a5100] font-black uppercase tracking-[0.15em] mb-1.5 block">
        {product.subcategory || product.category}
      </span>
      
      <h3 className="text-sm font-bold text-[#1c1b18] line-clamp-2 mb-2 leading-tight group-hover:text-[#8a5100] transition-colors flex-grow">
        {product.name}
      </h3>

      {/* Rating Row */}
      <div className="flex items-center gap-1.5 mb-3.5">
        <div className="flex items-center gap-0.5">
          {renderStars(product.rating)}
        </div>
        <span className="text-[10px] font-bold text-[#554434]/60">
          ({product.reviewsCount >= 1000 ? `${(product.reviewsCount / 1000).toFixed(1)}k` : product.reviewsCount})
        </span>
      </div>

      {/* Pricing & Add to Cart */}
      <div className="mt-auto">
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-black text-[#8a5100]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {hasDiscount && (
            <span className="text-xs text-[#554434]/50 line-through font-medium">
              ₹{product.originalPrice?.toLocaleString("en-IN")}
            </span>
          )}
        </div>
        
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`w-full py-3 rounded-2xl font-black uppercase tracking-[0.12em] text-[10px] flex items-center justify-center gap-2 transition-all active:scale-95 duration-200 ${
            isAdding
              ? "bg-[#653a00] text-white"
              : "bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-white hover:shadow-lg hover:shadow-[#bf7b1b]/20 hover:scale-[1.01]"
          }`}
        >
          {isAdding ? (
            <>
              <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Added!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
