import { useState, useEffect, useCallback, useMemo } from "react";
import type { Product, ProductInput } from "@/types";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "@/services/firestore";
import { deleteImage } from "@/services/storage";
import { useAuth } from "@/context/AuthContext";
import ProductForm from "./ProductForm";

export default function AdminDashboard({ onExit }: { onExit: () => void }) {
  const { logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data as Product[]);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter((p) => p.title.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q));
  }, [products, searchQuery]);

  const handleSave = async (data: ProductInput) => {
    if (editing) {
      await updateProduct(editing.id, data);
    } else {
      await createProduct(data);
    }
    setShowForm(false);
    setEditing(null);
    await load();
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    for (const url of confirmDelete.images ?? []) {
      await deleteImage(url);
    }
    await deleteProduct(confirmDelete.id);
    setConfirmDelete(null);
    await load();
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    setIsBulkDeleting(true);
    try {
      const targets = products.filter((p) => selectedIds.includes(p.id));
      for (const target of targets) {
        for (const url of target.images ?? []) {
          await deleteImage(url);
        }
        await deleteProduct(target.id);
      }
      setSelectedIds([]);
      await load();
    } finally {
      setIsBulkDeleting(false);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map((p) => p.id));
    }
  };

  const toggleSelectOne = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleLogout = async () => {
    await logout();
    onExit();
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-cream-100">
        <div className="sticky top-0 z-30 bg-cream-100/90 backdrop-blur-md border-b border-rose-200/60">
          <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => { setShowForm(false); setEditing(null); }}
              className="flex items-center gap-1.5 text-rose-900 hover:text-rose-800 active:scale-95 transition cursor-pointer font-semibold text-xs uppercase tracking-wider"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Cancel</span>
            </button>
            <h1 className="font-serif text-lg text-rose-950 font-semibold">{editing ? "Edit Design" : "New Collection Item"}</h1>
            <div className="w-16" />
          </div>
        </div>
        <div className="max-w-xl mx-auto px-4 pt-6 pb-20">
          <ProductForm product={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col selection:bg-rose-900 selection:text-white">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-cream-100/90 backdrop-blur-md border-b border-rose-200/50 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark text-rose-950 flex items-center justify-center font-serif font-extrabold text-base shadow-md ring-2 ring-rose-950/20 flex-shrink-0 tracking-tighter">
              MT
            </div>
            <div>
              <span className="text-[8px] text-gold-dark uppercase tracking-[0.2em] font-bold block leading-none">Tailor Portal</span>
              <h1 className="font-serif text-base sm:text-lg text-rose-950 font-bold">Atelier Dashboard</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onExit}
              className="text-xs font-semibold text-rose-900 bg-white hover:bg-rose-50 px-3.5 py-2 rounded-xl border border-rose-200/70 transition shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5 text-rose-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>View Shop</span>
            </button>
            <button
              onClick={handleLogout}
              className="text-xs font-semibold text-white bg-rose-950 hover:bg-rose-900 px-3.5 py-2 rounded-xl transition shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24 w-full flex-1">
        {/* Quick Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl border border-rose-200/60 shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-rose-900/60 block">Total Designs</span>
            <span className="font-serif text-2xl font-bold text-rose-950 mt-1 block">{products.length}</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-rose-200/60 shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-wider text-rose-900/60 block">Active Filtered</span>
            <span className="font-serif text-2xl font-bold text-rose-950 mt-1 block">{filteredProducts.length}</span>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-2xl border border-rose-200/60 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-rose-900/60 block">Quick Action</span>
            <button
              onClick={() => { setEditing(null); setShowForm(true); }}
              className="mt-2 w-full py-2 bg-rose-900 hover:bg-rose-800 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add New Design</span>
            </button>
          </div>
        </div>

        {/* Search & Bulk Control Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 bg-white/70 p-3 rounded-2xl border border-rose-200/60 shadow-sm">
          <div className="relative flex-1">
            <svg className="w-4 h-4 text-rose-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search catalog designs..."
              className="w-full bg-rose-50/30 border border-rose-200/50 rounded-xl pl-10 pr-4 py-2 text-xs text-rose-950 placeholder:text-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-900 transition"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            {filteredProducts.length > 0 && (
              <button
                onClick={toggleSelectAll}
                className="text-xs font-semibold text-rose-900 bg-rose-50 hover:bg-rose-100/70 px-3 py-2 rounded-xl border border-rose-200/50 transition cursor-pointer flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5 text-rose-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <span>{selectedIds.length === filteredProducts.length ? "Deselect All" : "Select All"}</span>
              </button>
            )}

            {selectedIds.length > 0 && (
              <button
                onClick={handleBulkDelete}
                disabled={isBulkDeleting}
                className="text-xs font-semibold text-white bg-red-600 hover:bg-red-700 px-3.5 py-2 rounded-xl transition shadow-sm cursor-pointer disabled:opacity-50 flex items-center gap-2"
              >
                {isBulkDeleting ? (
                  <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0117.138 21H6.862a2 2 0 01-1.995-1.858L4 7m5 0V5a2 2 0 012-2h2a2 2 0 012 2v2M4 7h16" />
                  </svg>
                )}
                <span>{isBulkDeleting ? "Deleting..." : `Delete Selected (${selectedIds.length})`}</span>
              </button>
            )}
          </div>
        </div>

        {/* Content List */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 ring-1 ring-rose-200/60 animate-pulse flex gap-4 shadow-sm">
                <div className="w-16 h-20 bg-rose-50/50 rounded-xl" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-3 bg-rose-50/50 rounded w-2/3" />
                  <div className="h-2.5 bg-rose-50/50 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-rose-200/40 p-8 shadow-sm">
            <p className="text-rose-950 font-semibold text-sm">No matching designs found</p>
            <p className="text-rose-900/50 text-xs mt-1">Try adjusting your search query or add a new listing.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {filteredProducts.map((p) => {
              const isSelected = selectedIds.includes(p.id);
              const prices = p.sizes?.map((s) => s.price).filter((pr) => pr > 0) || [];
              const priceText = prices.length > 0 
                ? prices.length === 1 || Math.min(...prices) === Math.max(...prices)
                  ? `PKR ${Math.min(...prices).toLocaleString()}`
                  : `PKR ${Math.min(...prices).toLocaleString()} – ${Math.max(...prices).toLocaleString()}`
                : "Price on request";

              return (
                <div
                  key={p.id}
                  onClick={() => { setEditing(p); setShowForm(true); }}
                  className={`bg-white rounded-2xl p-3.5 ring-1 transition-all duration-300 flex items-center gap-3.5 shadow-sm hover:shadow-md cursor-pointer group ${
                    isSelected ? "ring-rose-500 bg-rose-50/20" : "ring-rose-200/60 hover:ring-rose-300"
                  }`}
                >
                  {/* Unique Selection Marker / Checkbox */}
                  <div
                    onClick={(e) => toggleSelectOne(p.id, e)}
                    className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-rose-900 border-rose-900 text-white shadow-sm scale-105"
                        : "bg-rose-50/50 border-rose-200 hover:border-rose-400 text-transparent"
                    }`}
                  >
                    <svg className="w-3 h-3 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  {/* Thumbnail */}
                  <div className="w-14 h-16 sm:w-16 sm:h-20 rounded-xl overflow-hidden bg-rose-50/20 flex-shrink-0">
                    {p.images && p.images[0] ? (
                      <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-rose-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-sm font-semibold text-rose-950 truncate group-hover:text-rose-900 transition">{p.title}</h3>
                    <p className="text-[11px] text-stone-500 truncate mt-0.5">{p.description}</p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className="text-[10px] font-bold text-rose-900 bg-rose-50/80 px-2 py-0.5 rounded-md border border-rose-100/50">
                        {priceText}
                      </span>
                      <span className="text-[10px] font-semibold bg-rose-50 text-rose-800 px-2 py-0.5 rounded-md border border-rose-100/40">
                        {p.sizes?.length || 0} size{p.sizes?.length !== 1 ? "s" : ""}
                      </span>
                      <span className="text-[10px] font-semibold bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md">
                        {p.estimatedDays} day{p.estimatedDays !== 1 ? "s" : ""} turnaround
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => { setEditing(p); setShowForm(true); }}
                      className="text-xs font-semibold text-rose-900 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl transition cursor-pointer border border-rose-200/50 flex items-center gap-1"
                    >
                      <svg className="w-3 h-3 text-rose-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setConfirmDelete(p)}
                      className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl transition cursor-pointer border border-red-200/50 flex items-center gap-1"
                    >
                      <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0117.138 21H6.862a2 2 0 01-1.995-1.858L4 7m5 0V5a2 2 0 012-2h2a2 2 0 012 2v2M4 7h16" />
                      </svg>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Add Design Button */}
      <button
        onClick={() => { setEditing(null); setShowForm(true); }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gold text-rose-950 shadow-2xl flex items-center justify-center hover:bg-gold-light transition-all hover:scale-105 active:scale-95 duration-200 z-45 cursor-pointer border-2 border-white"
        aria-label="Add new design"
        title="Add New Design"
      >
        <svg className="w-6 h-6 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="bg-[#fdfbf7] w-full max-w-sm rounded-[2rem] shadow-2xl p-7 animate-pop-in border border-rose-200/40"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg text-rose-950 font-semibold text-center">Delete this design?</h3>
            <p className="text-xs text-stone-500 text-center mt-2 leading-relaxed">
              "{confirmDelete.title}" will be permanently removed along with its images.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 py-3 rounded-2xl border border-rose-200 text-rose-800 font-semibold text-xs hover:bg-rose-50/50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-3 rounded-2xl bg-red-600 text-white font-semibold text-xs hover:bg-red-700 active:scale-[0.98] transition cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0117.138 21H6.862a2 2 0 01-1.995-1.858L4 7m5 0V5a2 2 0 012-2h2a2 2 0 012 2v2M4 7h16" />
                </svg>
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}