import { useState, useEffect, useRef } from "react";
import { verifyAdminPin } from "@/services/auth";

interface AdminAuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AdminAuthModal({ open, onClose, onSuccess }: AdminAuthModalProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setPin("");
      setError("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin) return;
    setLoading(true);
    setError("");
    try {
      await verifyAdminPin(pin);
      onSuccess();
    } catch {
      setError("Incorrect password. Please try again.");
      setPin("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#fdfbf7] w-full max-w-sm rounded-[2rem] shadow-2xl p-8 animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-rose-50 flex items-center justify-center">
            <svg className="w-7 h-7 text-rose-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="font-serif text-xl text-rose-950 font-semibold">Admin Access</h2>
          <p className="text-xs text-rose-900/60 mt-1">Enter your password to manage listings</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            ref={inputRef}
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Password"
            className="w-full text-center tracking-[0.3em] text-lg bg-rose-50/20 border border-rose-200 rounded-2xl px-4 py-3.5 text-rose-950 placeholder:text-rose-300 placeholder:tracking-normal placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent transition"
          />
          {error && (
            <p className="text-sm text-red-500 text-center animate-shake">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !pin}
            className="w-full bg-rose-900 text-white font-semibold py-3.5 rounded-2xl hover:bg-rose-800 active:scale-[0.98] transition disabled:opacity-40 disabled:active:scale-100 cursor-pointer shadow-sm"
          >
            {loading ? "Verifying..." : "Enter"}
          </button>
        </form>

        <button
          onClick={onClose}
          className="w-full text-sm text-rose-800/60 mt-4 py-2 hover:text-rose-900 transition font-medium cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
