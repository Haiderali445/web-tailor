interface ShopHeaderProps {
  loading: boolean;
  onRefresh: () => void;
}

export function ShopHeader({ loading, onRefresh }: ShopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-cream-50/90 backdrop-blur-md border-b border-rose-200/50 shadow-sm">
      <div className="max-w-2xl mx-auto px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark text-rose-950 flex items-center justify-center font-serif font-extrabold text-base shadow-md ring-2 ring-rose-950/20 flex-shrink-0 tracking-tighter">
            MT
          </div>
          <div>
            <span className="text-[8px] text-gold-dark uppercase tracking-[0.2em] font-bold block leading-none">Home Atelier</span>
            <h1 className="font-serif text-sm sm:text-base text-rose-950 tracking-wide font-bold">Mehwish's Tailorshop</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block text-[11px] font-semibold text-rose-900 bg-rose-100/60 px-3 py-1 rounded-full border border-rose-200/50">
            Gujrat, Pakistan
          </span>
          <button
            onClick={onRefresh}
            title="Refresh Designs"
            className="w-8 h-8 rounded-full bg-white hover:bg-rose-50 border border-rose-200/70 text-rose-900 flex items-center justify-center transition shadow-sm active:scale-90 cursor-pointer"
          >
            <svg className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}