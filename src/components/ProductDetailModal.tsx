import React, { useState } from "react";
import { X, Star, Heart, ShoppingCart, ShieldCheck, Sparkles, Plus, Minus, Check } from "lucide-react";
import { Product, Review } from "../types";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantityKey: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}: ProductDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"desc" | "spec" | "highlights" | "reviews">("desc");
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "rev-1",
      author: "Aditi S.",
      rating: 5,
      comment: "Absolutely gorgeous craftsmanship. The energy and look of this is beyond words. Brings immediate tranquility into my living room/altar.",
      date: "2026-05-15",
    },
    {
      id: "rev-2",
      author: "Rahul M.",
      rating: 4,
      comment: "Very high quality premium finish. Packed beautifully inside a nice box. Truly authentic material. Delivery was speedy too.",
      date: "2026-05-24",
    },
  ]);

  // Form states for adding custom reviews
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);
  const [isAddedButtonState, setIsAddedButtonState] = useState(false);

  const incrementQty = () => setQty((prev) => prev + 1);
  const decrementQty = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    setIsAddedButtonState(true);
    onAddToCart(product, qty);
    setTimeout(() => {
      setIsAddedButtonState(false);
    }, 1000);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const added: Review = {
      id: `custom-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split("T")[0],
    };

    setReviews([added, ...reviews]);
    setNewAuthor("");
    setNewRating(5);
    setNewComment("");
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
    }, 3000);
  };

  // Recalculate average rating with user added comments
  const currentAvgRating = (
    (reviews.reduce((acc, r) => acc + r.rating, 0) + product.rating * 50) /
    (reviews.length + 50)
  ).toFixed(1);

  const currentTotalReviews = product.reviewsCount + reviews.length - 2;

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="fixed inset-0 bg-[#1c1b18]/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity">
      <div
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
        id="product-detail-dialog"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#f1ede7] text-[#554434] hover:bg-red-500 hover:text-white rounded-full transition-colors"
          title="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Images Side */}
        <div className="md:w-1/2 bg-[#fcfaf5] p-8 flex flex-col justify-between border-r border-[#e2d1c3]/20 overflow-y-auto">
          <div className="sticky top-0">
            <span className="bg-[#8a5100]/10 text-[#8a5100] px-3.5 py-1 text-[10px] font-black tracking-widest uppercase rounded-full mb-4 inline-block">
              {product.category}
            </span>
            <div className="aspect-square w-full rounded-2xl overflow-hidden shadow-lg border border-[#e2d1c3]/15 mb-6 bg-[#f1ede7]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Micro Badges & Guarantees */}
            <div className="space-y-3 bg-[#f1ede7]/40 p-4 rounded-2xl">
              <div className="flex items-center gap-2.5 text-xs text-[#554434] font-medium">
                <ShieldCheck className="w-4.5 h-4.5 text-[#8a5100]" />
                <span>100% Sourced Positively &amp; Authentically Verified</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#554434] font-medium">
                <Sparkles className="w-4.5 h-4.5 text-[#00668a]" />
                <span>Polished to Premium Altar-Ready Standards</span>
              </div>
            </div>
          </div>
        </div>

        {/* Configuration Core */}
        <div className="md:w-1/2 p-8 overflow-y-auto max-h-[85vh] md:max-h-full flex flex-col">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#1c1b18] mb-2 leading-tight">
              {product.name}
            </h2>
            <div className="flex items-center gap-2">
              <span className="flex text-[#ff9900]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(Number(currentAvgRating)) ? "fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
              </span>
              <span className="text-xs font-bold text-[#1c1b18]">
                {currentAvgRating} / 5.0
              </span>
              <span className="text-[#554434]/40">•</span>
              <span className="text-xs font-semibold text-[#554434]/70 hover:underline cursor-pointer">
                {currentTotalReviews} Total Ratings
              </span>
            </div>
          </div>

          {/* Price Container */}
          <div className="bg-[#fcfaf5] p-4 rounded-2xl mb-6 border border-[#e2d1c3]/25 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#554434]/60 uppercase tracking-widest block mb-1">
                Pricing Details
              </span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-black text-[#8a5100]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-[#554434]/50 line-through font-medium">
                    ₹{product.originalPrice?.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => onToggleFavorite(product.id)}
              className={`p-3 rounded-xl shadow-sm border ${
                isFavorite
                  ? "bg-red-50 border-red-200 text-red-500"
                  : "bg-white border-[#e2d1c3]/30 text-[#554434] hover:bg-[#8a5100]/5"
              }`}
              title="Toggle Favorite"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-[#e2d1c3]/30 mb-5 text-sm font-bold overflow-x-auto hide-scrollbar">
            <button
              onClick={() => setActiveTab("desc")}
              className={`pb-2.5 px-3 whitespace-nowrap border-b-2 transition-all ${
                activeTab === "desc"
                  ? "border-[#8a5100] text-[#8a5100]"
                  : "border-transparent text-[#554434]/60 hover:text-[#8a5100]"
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab("highlights")}
              className={`pb-2.5 px-3 whitespace-nowrap border-b-2 transition-all ${
                activeTab === "highlights"
                  ? "border-[#8a5100] text-[#8a5100]"
                  : "border-transparent text-[#554434]/60 hover:text-[#8a5100]"
              }`}
            >
              Highlights
            </button>
            <button
              onClick={() => setActiveTab("spec")}
              className={`pb-2.5 px-3 whitespace-nowrap border-b-2 transition-all ${
                activeTab === "spec"
                  ? "border-[#8a5100] text-[#8a5100]"
                  : "border-transparent text-[#554434]/60 hover:text-[#8a5100]"
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-2.5 px-3 whitespace-nowrap border-b-2 transition-all ${
                activeTab === "reviews"
                  ? "border-[#8a5100] text-[#8a5100]"
                  : "border-transparent text-[#554434]/60 hover:text-[#8a5100]"
              }`}
            >
              Community Reviews ({reviews.length})
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="flex-grow mb-6 text-sm text-[#554434]/80 leading-relaxed min-h-[160px]">
            {activeTab === "desc" && (
              <p className="font-medium text-[#1c1b18]/80">{product.description}</p>
            )}

            {activeTab === "highlights" && (
              <ul className="space-y-2 list-disc pl-5">
                {product.highlights.map((hlt, idx) => (
                  <li key={idx} className="font-medium">{hlt}</li>
                ))}
              </ul>
            )}

            {activeTab === "spec" && (
              <div className="space-y-2 py-1 pr-1 bg-[#fcfaf5]/40 rounded-xl">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="grid grid-cols-2 py-2 px-3 border-b border-[#e2d1c3]/10 text-xs">
                    <span className="font-bold text-[#1c1b18]">{key}</span>
                    <span className="font-medium text-[#554434]">{val}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                {/* List dynamic reviews */}
                <div className="max-h-[220px] overflow-y-auto space-y-4 pr-1">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="bg-[#fcfaf5] p-3 rounded-2xl border border-[#e2d1c3]/15">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-black text-xs text-[#1c1b18]">{rev.author}</span>
                        <span className="text-[10px] font-bold text-[#554434]/40">{rev.date}</span>
                      </div>
                      <div className="flex text-[#ff9900] mb-2 scale-90 origin-left">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < rev.rating ? "fill-current" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <p className="text-xs font-semibold text-[#554434]/85 leading-snug">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>

                {/* Review Form */}
                <form onSubmit={handleAddReview} className="border-t border-[#e2d1c3]/30 pt-4">
                  <h4 className="text-xs font-bold text-[#1c1b18] uppercase tracking-wide mb-3">
                    Add Your Experience
                  </h4>
                  {formSuccess && (
                    <p className="text-xs text-green-600 font-bold mb-3">
                      ✓ Thank you! Your spiritual review has been published.
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        placeholder="e.g. Priyanjali"
                        className="w-full text-xs p-2.5 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0 active:ring-0"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">
                        Select Rating
                      </label>
                      <select
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                        className="w-full text-xs p-2.5 border border-[#e2d1c3]/30 bg-white rounded-xl"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                        <option value={3}>⭐⭐⭐ (3 Stars)</option>
                        <option value={2}>⭐⭐ (2 Stars)</option>
                        <option value={1}>⭐ (1 Star)</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">
                      Your Thoughts
                    </label>
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Comment on the look, incense scent, details, or divine aura..."
                      rows={2}
                      className="w-full text-xs p-2.5 border border-[#e2d1c3]/30 bg-white rounded-xl resize-none"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#8a5100] text-white text-[10px] font-black uppercase tracking-wider rounded-xl hover:bg-[#653a00]"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Action Box */}
          <div className="border-t border-[#e2d1c3]/30 pt-5 flex items-center justify-between gap-4 mt-auto">
            {/* Quantity select */}
            <div className="flex items-center gap-1 bg-[#f1ede7] rounded-xl p-1 shrink-0">
              <button
                onClick={decrementQty}
                className="p-1.5 hover:bg-white rounded-lg transition-colors text-[#554434]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-xs font-black text-[#1c1b18]">
                {qty}
              </span>
              <button
                onClick={incrementQty}
                className="p-1.5 hover:bg-white rounded-lg transition-colors text-[#554434]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Added trigger */}
            <button
              onClick={handleAddToCart}
              className={`flex-grow py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-95 ${
                isAddedButtonState
                  ? "bg-green-600 text-white"
                  : "bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-white hover:shadow-lg"
              }`}
            >
              {isAddedButtonState ? (
                <>
                  <Check className="w-4.5 h-4.5" />
                  <span>Added successfully!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4.5 h-4.5" />
                  <span>Add {qty} to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
