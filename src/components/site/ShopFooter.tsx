interface ShopFooterProps {
  onAdminClick: () => void;
}

export function ShopFooter({ onAdminClick }: ShopFooterProps) {
  return (
    <footer className="bg-rose-950 text-cream-100 mt-20 border-t border-gold/20 shadow-xl">
      <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col items-center gap-5 text-center">
        {/* Light Monogram Crest */}
        <div className="w-12 h-12 rounded-full bg-cream-50 text-rose-950 flex items-center justify-center font-serif font-extrabold text-lg shadow-lg ring-2 ring-gold/40 tracking-tighter">
          MT
        </div>
        
        <div>
          <h3 className="font-serif text-lg text-cream-50 tracking-widest uppercase font-bold">Mehwish's Tailorshop</h3>
          <p className="text-xs text-cream-100/70 mt-1 max-w-sm leading-relaxed font-light">
            Home atelier crafting exquisite custom-fitted traditional wear with meticulous precision and heritage artistry.
          </p>
        </div>

        {/* Quick Info & Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-cream-100/90 font-medium py-2 border-y border-gold/15 w-full max-w-md">
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Gujrat, Pakistan</span>
          </div>
          <span className="text-gold/40">•</span>
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Made-to-Order</span>
          </div>
        </div>

        {/* Tailor Portal Button with Light Text and Icon */}
        <button
          onClick={onAdminClick}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-cream-50 hover:bg-gold-light active:scale-95 transition-all shadow-md text-xs font-bold tracking-wider uppercase cursor-pointer border border-white/30"
          aria-label="Tailor Portal Login"
        >
          <svg className="w-3.5 h-3.5 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-cream-50">Tailor Portal</span>
        </button>

        {/* Copyright & Rights */}
        <div className="text-[11px] text-cream-100/60 pt-3 border-t border-gold/15 w-full flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Maham's Tailorshop. All rights reserved.</p>
          <p className="tracking-wide uppercase text-[9px] text-gold-light">Designed for Excellence</p>
        </div>
      </div>
    </footer>
  );
}