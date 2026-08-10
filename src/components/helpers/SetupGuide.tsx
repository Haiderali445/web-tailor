import { useState, useEffect, type ReactNode } from "react";
import { firebaseConfigured } from "@/services/firebase";

/**
 * Returns whether Firebase environment variables are present.
 * When missing, the app shows a friendly setup guide instead of crashing.
 */
export function useFirebaseConfigured() {
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    setConfigured(firebaseConfigured);
  }, []);

  return configured;
}

export function SetupGuide({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl ring-1 ring-rose-200/50 p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-rose-50 flex items-center justify-center animate-bounce">
          <svg className="w-8 h-8 text-rose-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 3h.01M5 19h14a2 2 0 001.7-3l-7-12a2 2 0 00-3.4 0l-7 12a2 2 0 001.7 3z" />
          </svg>
        </div>
        <h1 className="text-xl font-serif text-rose-950 font-semibold mb-3">Connect Firebase to Launch</h1>
        <p className="text-sm text-stone-600 leading-relaxed mb-6">
          This marketplace needs a Firebase project to store listings and photos. Add your
          Firebase credentials to a <code className="px-1.5 py-0.5 bg-rose-50 rounded text-xs text-rose-900 font-medium">.env</code> file
          (copy from <code className="px-1.5 py-0.5 bg-rose-50 rounded text-xs text-rose-900 font-medium">.env.example</code>) and the
          shop will appear here automatically.
        </p>
        <div className="text-left bg-rose-50/20 border border-rose-100 rounded-2xl p-5 text-xs text-rose-900/70 font-mono leading-relaxed shadow-inner">
          VITE_FIREBASE_API_KEY=...<br />
          VITE_FIREBASE_AUTH_DOMAIN=...<br />
          VITE_FIREBASE_PROJECT_ID=...<br />
          VITE_FIREBASE_STORAGE_BUCKET=...<br />
          VITE_FIREBASE_MESSAGING_SENDER_ID=...<br />
          VITE_FIREBASE_APP_ID=...<br />
          VITE_ADMIN_EMAIL=...
        </div>
        {children}
      </div>
    </div>
  );
}
