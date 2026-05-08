import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/client";

/**
 * Creates or overwrites the /users/{uid} document after registration.
 * Stores only public-safe fields needed for group member search.
 */
export const syncUserProfile = async ({ uid, email, displayName, photoURL = null }) => {
  if (!isFirebaseConfigured) return;

  await setDoc(doc(db, "users", uid), {
    uid,
    email: (email ?? "").toLowerCase().trim(),
    displayName: displayName ?? "",
    photoURL: photoURL ?? null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};
