import { useState, useRef, type FormEvent } from "react";
import type { Product, ProductInput, SizePrice } from "@/types";

interface ProductFormProps {
  product: Product | null;
  onSave: (data: ProductInput) => Promise<void>;
  onCancel: () => void;
}

const SIZE_PRESETS = ["XS", "S", "M", "L", "XL", "XXL", "Custom"];

// High-end client-side image compression converting directly to Base64
function compressAndConvertToBase64(file: File, maxWidth = 1000, quality = 0.75): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Export as optimized JPEG base64 string
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

export default function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [title, setTitle] = useState(product?.title ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [estimatedDays, setEstimatedDays] = useState(String(product?.estimatedDays ?? 7));
  const [sizes, setSizes] = useState<SizePrice[]>(product?.sizes ?? [{ size: "M", price: 0 }]);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  
  const [processing, setProcessing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError("");
    
    const maxSizeBytes = 5 * 1024 * 1024; // 5MB limit
    const validFiles: File[] = [];
    
    for (const file of Array.from(files)) {
      if (file.size > maxSizeBytes) {
        setError("Each photo must be smaller than 5MB.");
        continue;
      }
      validFiles.push(file);
    }
    
    if (validFiles.length === 0) return;
    
    setProcessing(true);
    
    try {
      // Process all files concurrently and safely in the browser
      const compressedBase64Promises = validFiles.map((file) => compressAndConvertToBase64(file));
      const newBase64Images = await Promise.all(compressedBase64Promises);
      
      setImages((prev) => [...prev, ...newBase64Images]);
    } catch {
      setError("Failed to process images. Please try different photos.");
    } finally {
      setProcessing(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const addSize = () => {
    setSizes((prev) => [...prev, { size: "", price: 0 }]);
  };

  const removeSize = (index: number) => {
    setSizes((prev) => prev.filter((_, i) => i !== index));
  };

  const updateSize = (index: number, field: keyof SizePrice, value: string) => {
    setSizes((prev) =>
      prev.map((s, i) =>
        i === index ? { ...s, [field]: field === "price" ? parseFloat(value) || 0 : value } : s
      )
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a design title.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        estimatedDays: parseInt(estimatedDays) || 1,
        sizes: sizes.filter((s) => s.size.trim() !== ""),
        images,
      });
    } catch {
      setError("Failed to save design. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-8">
      {/* Image uploader */}
      <div>
        <label className="block text-sm font-semibold text-rose-900 mb-2">Photos</label>
        <div className="grid grid-cols-3 gap-2.5">
          {images.map((url, i) => (
            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden ring-1 ring-rose-200/60 group shadow-sm">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center text-xs hover:bg-black/80 transition cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={processing}
            className="aspect-square rounded-2xl border-2 border-dashed border-rose-200 flex flex-col items-center justify-center text-rose-800/60 hover:border-rose-350 hover:text-rose-500 bg-rose-50/10 hover:bg-rose-50/20 transition disabled:opacity-50 cursor-pointer"
          >
            {processing ? (
              <svg className="w-6 h-6 animate-spin text-rose-900" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <>
                <svg className="w-7 h-7 mb-1 text-rose-800/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="text-xs font-semibold text-rose-800/80">Add Photo</span>
              </>
            )}
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-semibold text-rose-900 mb-1.5">Design Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Linen Summer Dress"
          className="w-full bg-rose-50/10 border border-rose-200/80 rounded-2xl px-4 py-3.5 text-rose-955 placeholder:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-850 focus:border-transparent transition shadow-sm"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-rose-900 mb-1.5">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="Describe the design, fabric, style..."
          className="w-full bg-rose-50/10 border border-rose-200/80 rounded-2xl px-4 py-3.5 text-rose-955 placeholder:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-850 focus:border-transparent transition resize-none shadow-sm"
        />
      </div>

      {/* Estimated days */}
      <div>
        <label className="block text-sm font-semibold text-rose-900 mb-1.5">Days to Complete</label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEstimatedDays(String(Math.max(1, (parseInt(estimatedDays) || 1) - 1)))}
            className="w-11 h-11 rounded-2xl bg-rose-100/70 flex items-center justify-center text-rose-955 hover:bg-rose-100 active:scale-95 transition flex-shrink-0 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
            </svg>
          </button>
          <div className="flex-1 text-center bg-rose-50/20 border border-rose-200/70 rounded-2xl py-3 shadow-sm">
            <span className="text-lg font-bold text-rose-955">{estimatedDays}</span>
            <span className="text-sm text-rose-800/50 ml-1 font-medium">day{parseInt(estimatedDays) !== 1 ? "s" : ""}</span>
          </div>
          <button
            type="button"
            onClick={() => setEstimatedDays(String((parseInt(estimatedDays) || 0) + 1))}
            className="w-11 h-11 rounded-2xl bg-rose-100/70 flex items-center justify-center text-rose-955 hover:bg-rose-100 active:scale-95 transition flex-shrink-0 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Size & price matrix */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-semibold text-rose-900">Sizes & Prices</label>
          <button
            type="button"
            onClick={addSize}
            className="text-sm text-rose-955 font-bold flex items-center gap-1 hover:text-rose-900 active:scale-95 transition cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add
          </button>
        </div>
        <div className="space-y-2">
          {sizes.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <select
                value={s.size}
                onChange={(e) => updateSize(i, "size", e.target.value)}
                className="flex-1 bg-rose-50/20 border border-rose-200/80 rounded-xl px-3 py-3.5 text-sm text-rose-955 focus:outline-none focus:ring-2 focus:ring-rose-800 transition shadow-sm"
              >
                <option value="" disabled>Select size</option>
                {SIZE_PRESETS.map((preset) => (
                  <option key={preset} value={preset}>{preset}</option>
                ))}
              </select>
              <div className="relative w-36">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-rose-600 font-bold">PKR</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={s.price || ""}
                  onChange={(e) => updateSize(i, "price", e.target.value)}
                  placeholder="0"
                  className="w-full bg-rose-50/20 border border-rose-200/80 rounded-xl pl-12 pr-3 py-3.5 text-sm text-rose-955 placeholder:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-800 transition shadow-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => removeSize(i)}
                className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center text-rose-450 hover:bg-red-50 hover:text-red-500 active:scale-95 transition flex-shrink-0 cursor-pointer border border-rose-200/40"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0117.138 21H6.862a2 2 0 01-1.995-1.858L4 7m5 0V5a2 2 0 012-2h2a2 2 0 012 2v2M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-650 text-sm rounded-2xl px-4 py-3 border border-red-100 animate-shake">{error}</div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3.5 rounded-2xl border border-rose-200 text-rose-800 font-semibold hover:bg-rose-50/30 active:scale-[0.98] transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving || processing}
          className="flex-1 py-3.5 rounded-2xl bg-rose-900 text-white font-bold hover:bg-rose-800 active:scale-[0.98] transition disabled:opacity-50 cursor-pointer shadow-sm"
        >
          {saving ? "Saving..." : processing ? "Processing..." : product ? "Update" : "Publish"}
        </button>
      </div>
    </form>
  );
}