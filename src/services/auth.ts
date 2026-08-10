import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";
import { auth } from "./firebase";

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "";

export async function verifyAdminPin(pin: string): Promise<User> {
  if (!auth) throw new Error("Firebase is not configured.");
  if (!ADMIN_EMAIL) throw new Error("Admin email is not configured.");
  const cred = await signInWithEmailAndPassword(auth, ADMIN_EMAIL, pin);
  return cred.user;
}

export async function logoutAdmin(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}

export function onAdminSession(callback: (user: User | null) => void): () => void {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}
