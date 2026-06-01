import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ShoppingBag, MapPin, CreditCard, Sparkles, AlertCircle, ShoppingCart } from "lucide-react";
import { CartItem, OrderAddress } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "address" | "payment" | "success">("cart");
  const [paymentMethod, setPaymentMethod] = useState("UPI / QR Code");
  
  // Shipping Form State
  const [address, setAddress] = useState<OrderAddress>({
    name: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: ""
  });

  if (!isOpen) return null;

  // Calculators
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 1500;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  const handleQtyChange = (productId: string, currentQty: number, offset: number) => {
    const next = currentQty + offset;
    if (next < 1) {
      onRemoveItem(productId);
    } else {
      onUpdateQty(productId, next);
    }
  };

  const handleNextStep = () => {
    if (checkoutStep === "cart") {
      setCheckoutStep("address");
    } else if (checkoutStep === "address") {
      setCheckoutStep("payment");
    }
  };

  const handlePrevStep = () => {
    if (checkoutStep === "address") {
      setCheckoutStep("cart");
    } else if (checkoutStep === "payment") {
      setCheckoutStep("address");
    }
  };

  const handleOrderSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep("success");
  };

  const handleBackToShopping = () => {
    onClearCart();
    setCheckoutStep("cart");
    // Reset address form
    setAddress({ name: "", email: "", phone: "", street: "", city: "", state: "", zip: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#1c1b18]/60 backdrop-blur-sm z-50 flex justify-end transition-opacity">
      {/* Backdrop Trigger close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Slide Box Container */}
      <div 
        className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 transition-transform transform translate-x-0"
        id="shopping-cart-panel"
      >
        {/* Header toolbar */}
        <div className="p-6 border-b border-[#e2d1c3]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#8a5100]" />
            <h2 className="text-lg font-black text-[#1c1b18] uppercase tracking-wide">
              {checkoutStep === "success" ? "Order Confirmed" : `Your Cart (${cartItems.length})`}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-[#f1ede7] text-[#554434] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ProgressBar */}
        {checkoutStep !== "success" && cartItems.length > 0 && (
          <div className="bg-[#fcfaf5] px-6 py-3 border-b border-[#e2d1c3]/15 grid grid-cols-3 gap-2 text-center text-[10px] font-black uppercase tracking-wider">
            <span className={`${checkoutStep === "cart" ? "text-[#8a5100] border-b-2 border-[#8a5100]" : "text-gray-400"} pb-1`}>
              1. Cart Items
            </span>
            <span className={`${checkoutStep === "address" ? "text-[#8a5100] border-b-2 border-[#8a5100]" : "text-gray-400"} pb-1`}>
              2. Shipping
            </span>
            <span className={`${checkoutStep === "payment" ? "text-[#8a5100] border-b-2 border-[#8a5100]" : "text-gray-400"} pb-1`}>
              3. Payment
            </span>
          </div>
        )}

        {/* Core dynamic layout */}
        <div className="flex-grow overflow-y-auto p-6">
          {cartItems.length === 0 && checkoutStep !== "success" ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#f1ede7] flex items-center justify-center mb-4">
                <ShoppingCart className="w-8 h-8 text-[#554434]" />
              </div>
              <h3 className="text-base font-bold text-[#1c1b18] mb-1">Your cart is empty</h3>
              <p className="text-xs text-[#554434]/60 max-w-xs mb-6">
                Add beautiful high-quality items from our collections to populate your cart of abundance.
              </p>
              <button 
                onClick={onClose} 
                className="px-6 py-3 bg-[#8a5100] text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#653a00]"
              >
                Explore Sanctuary Finds
              </button>
            </div>
          ) : (
            <>
              {checkoutStep === "cart" && (
                <div className="space-y-4">
                  {/* Delivery Threshold banner */}
                  {shipping === 0 ? (
                    <div className="bg-green-50 text-green-700 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-green-600 shrink-0" />
                      <span>Congratulations! You qualified for free shipping.</span>
                    </div>
                  ) : (
                    <div className="bg-[#fcfaf5] text-[#8a5100] p-3 rounded-xl text-xs font-semibold border border-[#e2d1c3]/30 flex items-center justify-between">
                      <span>Add <b>₹{remainingForFreeShipping}</b> more for free shipping</span>
                      <span className="text-[10px] bg-[#8a5100]/10 px-2 py-0.5 rounded font-black">₹{subtotal}/₹1,500</span>
                    </div>
                  )}

                  {/* List items */}
                  <div className="divide-y divide-[#e2d1c3]/20">
                    {cartItems.map((item) => (
                      <div key={item.product.id} className="py-4 flex gap-4 items-center">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f1ede7] border border-[#e2d1c3]/20 shrink-0">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow">
                          <h4 className="text-xs font-bold text-[#1c1b18] line-clamp-1 mb-1">
                            {item.product.name}
                          </h4>
                          <span className="text-xs font-black text-[#8a5100] block mb-1.5">
                            ₹{item.product.price.toLocaleString("en-IN")}
                          </span>
                          <div className="flex items-center justify-between">
                            {/* Controller */}
                            <div className="flex items-center gap-1 bg-[#f1ede7] rounded-lg p-0.5 scale-90 origin-left">
                              <button 
                                onClick={() => handleQtyChange(item.product.id, item.quantity, -1)}
                                className="p-1 hover:bg-white rounded transition-colors"
                              >
                                <Minus className="w-3 h-3 text-[#554434]" />
                              </button>
                              <span className="w-5 text-center text-xs font-black text-[#1c1b18]">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => handleQtyChange(item.product.id, item.quantity, 1)}
                                className="p-1 hover:bg-white rounded transition-colors"
                              >
                                <Plus className="w-3 h-3 text-[#554434]" />
                              </button>
                            </div>
                            <button 
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50"
                              title="Delete item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {checkoutStep === "address" && (
                <form id="shipping-address-checkout" onSubmit={(e) => { e.preventDefault(); handleNextStep(); }} className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#8a5100] uppercase tracking-wide border-b border-[#e2d1c3]/15 pb-2 mb-4">
                    <MapPin className="w-4.5 h-4.5" />
                    <span>Enter Shipping Destination</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={address.name}
                        onChange={(e) => setAddress({...address, name: e.target.value})}
                        placeholder="e.g. Ramesh Chandra" 
                        className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">Email</label>
                        <input 
                          type="email" 
                          required
                          value={address.email}
                          onChange={(e) => setAddress({...address, email: e.target.value})}
                          placeholder="vessel@gmail.com" 
                          className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">Phone Number</label>
                        <input 
                          type="tel" 
                          required
                          value={address.phone}
                          onChange={(e) => setAddress({...address, phone: e.target.value})}
                          placeholder="+91 XXXXX XXXXX" 
                          className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">Street Address</label>
                      <input 
                        type="text" 
                        required
                        value={address.street}
                        onChange={(e) => setAddress({...address, street: e.target.value})}
                        placeholder="Flat 101, Shiv Altar Apartment, Sector 15" 
                        className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">City</label>
                        <input 
                          type="text" 
                          required
                          value={address.city}
                          onChange={(e) => setAddress({...address, city: e.target.value})}
                          placeholder="Mumbai" 
                          className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">State</label>
                        <input 
                          type="text" 
                          required
                          value={address.state}
                          onChange={(e) => setAddress({...address, state: e.target.value})}
                          placeholder="MH" 
                          className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">Zip Code</label>
                        <input 
                          type="text" 
                          required
                          value={address.zip}
                          onChange={(e) => setAddress({...address, zip: e.target.value})}
                          placeholder="400001" 
                          className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                        />
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {checkoutStep === "payment" && (
                <form id="payment-gateways-form" onSubmit={handleOrderSubmission} className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#8a5100] uppercase tracking-wide border-b border-[#e2d1c3]/15 pb-2 mb-4">
                    <CreditCard className="w-4.5 h-4.5" />
                    <span>Choose Payment Tool</span>
                  </div>

                  <div className="space-y-3">
                    <div 
                      onClick={() => setPaymentMethod("UPI / QR Code")}
                      className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between ${
                        paymentMethod === "UPI / QR Code"
                          ? "border-[#8a5100] bg-[#fcfaf5]"
                          : "border-[#e2d1c3]/20 bg-white hover:bg-[#f1ede7]/25"
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold text-[#1c1b18] block">Instant BHIM/UPI/GPay/PhonePe</span>
                        <span className="text-[10px] text-[#554434]/40 font-semibold block">Secured scanning gateway of India</span>
                      </div>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === "UPI / QR Code" ? "border-[#8a5100] bg-[#8a5100]" : "border-[#e2d1c3]/50"
                      }`}>
                        {paymentMethod === "UPI / QR Code" && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                      </span>
                    </div>

                    <div 
                      onClick={() => setPaymentMethod("Credit / Debit Card")}
                      className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between ${
                        paymentMethod === "Credit / Debit Card"
                          ? "border-[#8a5100] bg-[#fcfaf5]"
                          : "border-[#e2d1c3]/20 bg-white hover:bg-[#f1ede7]/25"
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold text-[#1c1b18] block">Credit / Debit Card</span>
                        <span className="text-[10px] text-[#554434]/40 font-semibold block">Visa, Mastercard, RuPay, Amex processed</span>
                      </div>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === "Credit / Debit Card" ? "border-[#8a5100] bg-[#8a5100]" : "border-[#e2d1c3]/50"
                      }`}>
                        {paymentMethod === "Credit / Debit Card" && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                      </span>
                    </div>

                    <div 
                      onClick={() => setPaymentMethod("Cash on Delivery")}
                      className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between ${
                        paymentMethod === "Cash on Delivery"
                          ? "border-[#8a5100] bg-[#fcfaf5]"
                          : "border-[#e2d1c3]/20 bg-white hover:bg-[#f1ede7]/25"
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold text-[#1c1b18] block">Cash on Delivery (COD)</span>
                        <span className="text-[10px] text-[#554434]/40 font-semibold block">Pay directly to our delivery executive</span>
                      </div>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === "Cash on Delivery" ? "border-[#8a5100] bg-[#8a5100]" : "border-[#e2d1c3]/50"
                      }`}>
                        {paymentMethod === "Cash on Delivery" && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 border border-orange-200/40 rounded-2xl text-xs text-[#8a5100] leading-relaxed flex gap-3">
                    <AlertCircle className="w-5 h-5 text-[#8a5100] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Safe Shopping Guarantee:</span>
                      Your connection is encrypted with active 256-bit SSL protocols. Shipping verified via secure logistics channels.
                    </div>
                  </div>
                </form>
              )}

              {checkoutStep === "success" && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  {/* Circle Checkmark Banner */}
                  <div className="w-20 h-20 rounded-full bg-green-50 border border-green-200 text-green-600 flex items-center justify-center shadow-lg relative">
                    <svg className="w-10 h-10 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <div className="absolute top-0 right-0 w-4 h-4 bg-[#8a5100] rounded-full animate-ping"></div>
                  </div>

                  <div>
                    <span className="text-[10px] font-black bg-green-100 text-green-700 px-3 py-1 rounded-full uppercase tracking-widest">
                      Jai Ganesha!
                    </span>
                    <h3 className="text-xl font-black text-[#1c1b18] mt-2 mb-1">
                      Order Placed Successfully!
                    </h3>
                    <p className="text-xs text-[#554434]/65">
                      Your sacred order has been recorded into our temple database.
                    </p>
                  </div>

                  {/* Summary slip */}
                  <div className="bg-[#fcfaf5] p-5 rounded-2xl text-left border border-[#e2d1c3]/30 w-full space-y-3">
                    <div className="flex justify-between border-b border-[#e2d1c3]/15 pb-2 text-[10px] font-black text-[#554434] uppercase tracking-wide">
                      <span>Order #Z-{Math.floor(100000 + Math.random() * 900000)}</span>
                      <span>{new Date().toISOString().split("T")[0]}</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-[#1c1b18]">
                      <div className="flex justify-between">
                        <span className="text-[#554434]/60 font-semibold">Customer:</span>
                        <span className="font-bold">{address.name || "Abhijit J."}</span>
                      </div>
                      <div className="flex justify-between flex-wrap gap-2">
                        <span className="text-[#554434]/60 font-semibold">Delivery To:</span>
                        <span className="font-bold text-right">{address.street || "Siddhivinayak Appt, Mumbai"}, {address.city || "Mumbai"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#554434]/60 font-semibold">Payment Tool:</span>
                        <span className="font-bold text-[#8a5100]">{paymentMethod}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#e2d1c3]/15 text-sm font-black text-[#8a5100]">
                        <span>Grand Total:</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-400 font-bold max-w-sm">
                    Shipping updates including tracking URL are being prepared and will be texted shortly.
                  </p>

                  <button
                    onClick={handleBackToShopping}
                    className="w-full py-4 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-on-primary text-xs font-black uppercase tracking-widest rounded-2xl shadow-md flex items-center justify-center gap-2.5 hover:shadow-lg active:scale-95 duration-200"
                  >
                    <span>Continue Divine Shopping</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer actions block (only show if not success and have items) */}
        {checkoutStep !== "success" && cartItems.length > 0 && (
          <div className="p-6 border-t border-[#e2d1c3]/30 bg-[#fcfaf5] sticky bottom-0">
            <div className="space-y-2 mb-4 text-xs font-semibold text-[#554434]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#1c1b18] text-sm">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Cost</span>
                <span className="font-bold text-[#1c1b18] text-sm">
                  {shipping === 0 ? <span className="text-green-600">FREE</span> : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-[#8a5100] pt-1 border-t border-[#e2d1c3]/15 text-sm font-black uppercase tracking-wide">
                <span>Estimated Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Stepper inputs */}
            {checkoutStep === "cart" && (
              <button
                onClick={handleNextStep}
                className="w-full py-4 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-on-primary text-xs font-black uppercase tracking-widest rounded-2xl shadow-md hover:shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 active:scale-95 duration-200"
              >
                <span>Proceed to Check Out</span>
              </button>
            )}

            {checkoutStep === "address" && (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="w-1/3 py-4 bg-white text-[#554434] text-xs font-black uppercase tracking-widest border border-[#e2d1c3]/30 rounded-2xl hover:bg-neutral-50 active:scale-95"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="shipping-address-checkout"
                  className="w-2/3 py-4 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-on-primary text-xs font-black uppercase tracking-widest rounded-2xl hover:scale-[1.01] shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>Select Payment</span>
                </button>
              </div>
            )}

            {checkoutStep === "payment" && (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="w-1/3 py-4 bg-white text-[#554434] text-xs font-black uppercase tracking-widest border border-[#e2d1c3]/30 rounded-2xl hover:bg-neutral-50 active:scale-95"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="payment-gateways-form"
                  className="w-2/3 py-4 bg-[#8a5100] text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-[#653a00] active:scale-95 shadow-md flex items-center justify-center gap-2"
                >
                  <span>Place Your Order</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
