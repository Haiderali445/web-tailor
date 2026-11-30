import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

function priceRange(sizes: Product["sizes"]): string {
  if (!sizes || sizes.length === 0) return "Price on request";
  const prices = sizes.map((s) => s.price).filter((p) => p > 0);
  if (prices.length === 0) return "Price on request";
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if (min === max) return `PKR ${min.toLocaleString()}`;
  return `PKR ${min.toLocaleString()} – ${max.toLocaleString()}`;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!phoneNumber) return;
    const message = `Hi, I'm interested in the ${product.title}. I'd love to discuss custom measurements and pricing.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div
      onClick={onClick}
      className="group text-left bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm ring-1 ring-rose-200/40 transition-all duration-300 hover:shadow-md hover:ring-rose-350/70 active:scale-[0.97] cursor-pointer flex flex-col h-full justify-between"
    >
      <div>
        <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-rose-50/10 relative">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 scale-100 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-rose-200">
              <svg className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Handcrafted Badge */}
          <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 bg-[#fdfbf7]/90 text-rose-900 text-[8px] sm:text-[9px] tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full backdrop-blur-sm font-bold shadow-sm border border-rose-200/20">
            Handcrafted in {product.estimatedDays} day{product.estimatedDays !== 1 ? "s" : ""}
          </div>

          {/* Circular WhatsApp Floating Button */}
          {phoneNumber && (
            <button
              onClick={handleWhatsAppClick}
              className="absolute bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white flex items-center justify-center shadow-lg transition-all duration-200 z-10 cursor-pointer border border-white/20"
              aria-label="Ask via WhatsApp"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </button>
          )}
        </div>

        <div className="p-2.5 sm:p-3.5">
          <h3 className="font-serif text-xs sm:text-sm font-semibold text-rose-950 leading-snug line-clamp-1 group-hover:text-rose-900 transition-colors">
            {product.title}
          </h3>
          <p className="text-[10px] sm:text-[11px] text-stone-500 mt-0.5 sm:mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-2 sm:mt-2.5">
            <span className="text-xs sm:text-sm font-bold text-rose-900">{priceRange(product.sizes)}</span>
            <span className="text-[8px] sm:text-[9px] font-semibold bg-rose-50 text-rose-800 px-1.5 py-0.5 sm:px-2 rounded-md shadow-sm border border-rose-100/30">
              {product.sizes?.length || 0} size{product.sizes?.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}