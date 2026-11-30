import { useState, useEffect } from "react";
import type { Product } from "@/types";

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const images = product.images && product.images.length > 0 ? product.images : [];
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";

  const handleWhatsAppClick = () => {
    if (!phoneNumber) return;
    const message = `Hi, I'm interested in the ${product.title}. I'd love to discuss custom measurements and pricing.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#fdfbf7] w-full sm:max-w-md max-h-[88vh] sm:max-h-[85vh] rounded-t-[2.5rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col animate-slide-up shadow-2xl ring-1 ring-rose-200/50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header / Close Button Layer */}
        <div className="relative bg-rose-50/20 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#fdfbf7]/90 hover:bg-white shadow-md flex items-center justify-center text-rose-900 active:scale-90 transition duration-200 cursor-pointer border border-rose-100/40"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {images.length > 0 ? (
            <div className="aspect-[4/3] sm:aspect-[4/3] w-full overflow-hidden bg-rose-50/10">
              <img src={images[activeImage]} alt={product.title} className="w-full h-full object-cover object-center" />
            </div>
          ) : (
            <div className="aspect-[4/3] sm:aspect-[4/3] w-full flex items-center justify-center text-rose-200">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm animate-pop-in">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${i === activeImage ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 pt-4 pb-6 space-y-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl text-rose-950 font-semibold leading-snug">{product.title}</h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">{product.description}</p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold bg-rose-50 text-rose-800 px-3 py-1.5 rounded-xl w-max">
            <svg className="w-4 h-4 text-rose-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Estimated completion: <span className="font-bold text-rose-950">{product.estimatedDays} day{product.estimatedDays !== 1 ? "s" : ""}</span>
          </div>

          <div>
            <h3 className="font-serif text-sm text-rose-900 mb-2.5 font-medium">Available Sizes & Prices</h3>
            {product.sizes && product.sizes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.sizes.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-white rounded-xl px-3.5 py-3 ring-1 ring-rose-200/60 shadow-sm"
                  >
                    <span className="text-xs font-medium text-stone-700 bg-rose-50/50 px-2 py-0.5 rounded-md">{s.size}</span>
                    <span className="text-xs font-bold text-rose-950">PKR {s.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-rose-900/50 italic">Pricing available on request.</p>
            )}
          </div>

          {phoneNumber && (
            <button
              onClick={handleWhatsAppClick}
              className="w-full mt-2 py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition duration-200 shadow-md active:scale-[0.98] cursor-pointer"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Inquire via WhatsApp
            </button>
          )}
        </div>
      </div>
    </div>
  );
}