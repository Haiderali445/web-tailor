import { useState, useEffect, useCallback } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { useFirebaseConfigured, SetupGuide } from "@/components/helpers/SetupGuide";
import ProductGrid from "@/components/product/ProductGrid";
import AdminAuthModal from "@/components/admin/AdminAuthModal";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { ShopHeader } from "@/components/site/ShopHeader";
import { ShopFooter } from "@/components/site/ShopFooter";
import { GlobalWhatsAppButton } from "@/components/helpers/GlobalWhatsAppButton";
import { fetchProducts } from "@/services/firestore";
import type { Product } from "@/types";

function MarketplaceView() {
  const { admin } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data as Product[]);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (showAdmin) {
    return <AdminDashboard onExit={() => setShowAdmin(false)} />;
  }

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col selection:bg-rose-900 selection:text-white relative">
      <AnnouncementBar />
      <ShopHeader loading={loading} onRefresh={load} />

      {/* Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 pt-8 pb-12">
        <div className="mb-8 text-center sm:text-left border-b border-rose-200/40 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/60 text-rose-900 text-[10px] font-bold tracking-widest uppercase mb-3 border border-rose-200/40">
            <span>✦</span> Handcrafted Collection <span>✦</span>
          </div>
          <p className="font-serif text-lg text-rose-900 tracking-wide font-medium">Bespoke Tailorshop</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-rose-950 tracking-tight font-bold">Designed to Impress</h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 font-light max-w-md">
            Explore our curated lookbook of custom-tailored traditional wear. Tap any design to view details or inquire instantly.
          </p>
        </div>

        <ProductGrid products={products} loading={loading} />
      </main>

      <ShopFooter onAdminClick={() => {
        if (admin) {
          setShowAdmin(true);
        } else {
          setShowAuth(true);
        }
      }} />

      <GlobalWhatsAppButton />

      <AdminAuthModal
        open={showAuth}
        onClose={() => setShowAuth(false)}
        onSuccess={() => {
          setShowAuth(false);
          setShowAdmin(true);
        }}
      />
    </div>
  );
}

function AppInner() {
  const configured = useFirebaseConfigured();

  if (configured === null) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-rose-200 border-t-rose-950 rounded-full animate-spin" />
      </div>
    );
  }

  if (configured === false) {
    return <SetupGuide />;
  }

  return (
    <AuthProvider>
      <MarketplaceView />
    </AuthProvider>
  );
}

export default function App() {
  return <AppInner />;
}