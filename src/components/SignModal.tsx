import React, { useState } from "react";
import { X, User, Heart, Package, Smile, AlertCircle } from "lucide-react";

interface SignModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: string | null;
  onLogin: (name: string) => void;
  onLogout: () => void;
}

export default function SignModal({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout
}: SignModalProps) {
  const [nameInput, setNameInput] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    onLogin(nameInput.trim());
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-[#1c1b18]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Backdrop Trigger */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Main card box */}
      <div 
        className="relative bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl z-10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-[#f1ede7] rounded-full text-[#554434] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {currentUser ? (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 bg-[#8a5100]/10 text-[#8a5100] rounded-full flex items-center justify-center mx-auto text-xl font-black uppercase">
              {currentUser.charAt(0)}
            </div>

            <div>
              <h3 className="text-lg font-black text-[#1c1b18]">Pranam, {currentUser}!</h3>
              <p className="text-xs text-[#554434]/60 mt-1">Welcome to your sacred spiritual portal.</p>
            </div>

            {/* Account Dashboard Features */}
            <div className="bg-[#fcfaf5] rounded-2xl p-4 text-left border border-[#e2d1c3]/20 divide-y divide-[#e2d1c3]/15">
              <div className="flex items-center justify-between py-2.5 text-xs font-semibold text-[#1c1b18]">
                <span className="flex items-center gap-2 text-[#554434]/70">
                  <Package className="w-4 h-4 text-[#8a5100]" />
                  <span>Order Tracking Status</span>
                </span>
                <span className="text-[9px] bg-green-100 text-green-700 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">Active</span>
              </div>
              <div className="flex items-center justify-between py-2.5 text-xs font-semibold text-[#1c1b18]">
                <span className="flex items-center gap-2 text-[#554434]/70">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  <span>Wishlist Safe Storage</span>
                </span>
                <span className="font-extrabold tracking-wide">Unlimited</span>
              </div>
              <div className="flex items-center justify-between py-2.5 text-xs font-semibold text-[#1c1b18]">
                <span className="flex items-center gap-2 text-[#554434]/70">
                  <Smile className="w-4 h-4 text-[#00668a]" />
                  <span>Zenith Prime Member</span>
                </span>
                <span className="text-[9px] bg-[#8a5100]/10 text-[#8a5100] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">Yes</span>
              </div>
            </div>

            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-3 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 font-bold uppercase tracking-widest text-[10px] rounded-xl transition-all"
            >
              Sign Out Account
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-[#1c1b18]">Sign In Portal</h3>
              <p className="text-sm font-semibold text-[#554434]/60">Customize your Zenith experience</p>
            </div>

            {success ? (
              <div className="text-center py-4 text-green-600 font-bold text-xs space-y-2">
                <Smile className="w-10 h-10 mx-auto text-green-600 animate-bounce" />
                <span>Pranam! Registration successful. Welcoming you...</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-[#554434] uppercase tracking-wider block mb-1">
                    Enter Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Abhijit J."
                    className="w-full text-xs p-3 border border-[#e2d1c3]/30 bg-white rounded-xl focus:ring-0"
                    maxLength={20}
                  />
                </div>

                <div className="p-3.5 bg-neutral-50 rounded-2xl flex gap-3 text-[11px] text-[#554434]/70 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-[#8a5100] shrink-0 mt-0.5" />
                  <span>Entering your profile customizes order dispatches and alters local greeting states beautifully. No password required for preview simulation.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-br from-[#8a5100] to-[#ff9900] text-on-primary text-xs font-black uppercase tracking-widest rounded-xl hover:shadow-lg transition-all"
                >
                  Join Account
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
