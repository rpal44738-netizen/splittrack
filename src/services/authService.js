import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/client";
import { normalizeFirebaseError } from "../utils/firebaseErrors";
import { syncUserProfile } from "./userProfileService";

/**
 * Sign in with email + password.
 * Returns the Firebase user object on success.
 * Throws a normalised, user-friendly error string on failure.
 */
export const loginWithEmail = async ({ email, password }) => {
  if (!isFirebaseConfigured) {
    // Demo-mode fallback — no real auth required
    return { uid: "demo-user", email, displayName: "Product Owner" };
  }

  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    throw new Error(normalizeFirebaseError(error));
  }
};

/**
 * Create a new account with email + password.
 * Also sets the Firebase displayName via updateProfile.
 * Returns the Firebase user on success.
 */
export const registerWithEmail = async ({ name, email, password }) => {
  if (!isFirebaseConfigured) {
    return { uid: "demo-user", email, displayName: name };
  }

  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(result.user, { displayName: name });
    }
    await syncUserProfile({
      uid: result.user.uid,
      email: result.user.email,
      displayName: name || result.user.displayName || "",
    });
    return result.user;
  } catch (error) {
    throw new Error(normalizeFirebaseError(error));
  }
};

/**
 * Send a password-reset email.
 * Always resolves (so the UI can show a generic success message without
 * leaking whether the email exists).
 */
export const requestPasswordReset = async (email) => {
  if (!isFirebaseConfigured) {
    return true;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    return true;
  } catch (error) {
    // Silently swallow user-not-found so we don't leak account existence
    if (error?.code === "auth/user-not-found") return true;
    throw new Error(normalizeFirebaseError(error));
  }
};

/**
 * Update the current user's display name.
 * In demo mode this is a no-op.
 */
export const updateDisplayName = async (newName) => {
  if (!isFirebaseConfigured) return true;
  try {
    await updateProfile(auth.currentUser, { displayName: newName });
    return true;
  } catch (error) {
    throw new Error(normalizeFirebaseError(error));
  }
};

/**
 * Sign out the current user.
 */
export const logout = async () => {
  if (!isFirebaseConfigured) {
    return true;
  }

  try {
    await signOut(auth);
    return true;
  } catch (error) {
    throw new Error(normalizeFirebaseError(error));
  }
};
