import React from "react";
import { X, Heart, ShoppingCart, Trash2, Sparkles } from "lucide-react";
import { Product } from "../types";

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Product[];
  onRemoveFavorite: (id: string) => void;
  onMoveToCart: (product: Product) => void;
}

export default function FavoritesDrawer({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onMoveToCart
}: FavoritesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#1c1b18]/60 backdrop-blur-sm z-50 flex justify-end transition-opacity">
      {/* Backdrop trigger */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Slide Box Container */}
      <div 
        className="relative bg-white w-full max-w-sm h-full shadow-2xl flex flex-col z-10 transition-all"
        id="favorites-wishlist-panel"
      >
        {/* Header bar */}
        <div className="p-6 border-b border-[#e2d1c3]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500 animate-pulse" />
            <h2 className="text-base font-black text-[#1c1b18] uppercase tracking-wide">
              Your Favorites ({favorites.length})
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-[#f1ede7] text-[#554434] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Content */}
        <div className="flex-grow overflow-y-auto p-6">
          {favorites.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fcfaf5] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-gray-300" />
              </div>
              <h3 className="text-sm font-bold text-[#1c1b18] mb-1">Favorites zone is peaceful</h3>
              <p className="text-xs text-[#554434]/60 max-w-xs mb-6">
                Click the heart symbols on our Brass Idols, crystals, or aroma items to save resources here.
              </p>
              <button 
                onClick={onClose}
                className="px-5 py-2.5 bg-[#8a5100]/10 text-[#8a5100] text-xs font-black uppercase tracking-wider rounded-xl hover:bg-[#8a5100]/20"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-4 divide-y divide-[#e2d1c3]/15">
              {favorites.map((product) => (
                <div key={product.id} className="pt-4 first:pt-0 flex gap-4 items-center">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#f1ede7] border border-[#e2d1c3]/20 shrink-0">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-bold text-[#1c1b18] truncate mb-0.5" title={product.name}>
                      {product.name}
                    </h4>
                    <span className="text-xs font-black text-[#8a5100] block mb-1.5">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onMoveToCart(product)}
                        className="text-[10px] font-black bg-[#8a5100] text-white px-3 py-1.5 rounded-lg flex items-center gap-1 uppercase tracking-wider hover:bg-[#653a00]"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        <span>Move to cart</span>
                      </button>
                      <button
                        onClick={() => onRemoveFavorite(product.id)}
                        className="p-1.5 text-[#554434]/60 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info banner */}
        {favorites.length > 0 && (
          <div className="p-6 bg-[#fcfaf5] border-t border-[#e2d1c3]/30 text-[10px] text-[#554434]/60 uppercase tracking-widest text-center flex items-center justify-center gap-2 font-black">
            <Sparkles className="w-4 h-4 text-[#8a5100]" />
            <span>Favorited items do not expire</span>
          </div>
        )}
      </div>
    </div>
  );
}
