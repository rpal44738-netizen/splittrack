import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/client";
import {
  loginWithEmail,
  logout,
  registerWithEmail,
  requestPasswordReset,
  updateDisplayName,
} from "../services/authService";

const AuthContext = createContext(null);

// Demo user injected when Firebase is not configured (local dev without .env)
const DEMO_USER = {
  uid: "demo-user",
  email: "founder@splittrack.dev",
  displayName: "Product Owner",
};

export const AuthProvider = ({ children }) => {
  // Start with the demo user when Firebase is absent so the UI renders immediately
  const [user, setUser] = useState(isFirebaseConfigured ? null : DEMO_USER);
  // Only show a loading state when Firebase is configured (we need to wait for
  // onAuthStateChanged before we know if there's a persisted session).
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return undefined;
    }

    // Subscribe to Firebase auth state. This fires immediately with the
    // current persisted user (or null) before any user interaction.
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Wrap login so the component calling it just gets a plain promise —
  // no Firebase internals leak out.
  const login = useCallback(async (credentials) => {
    const firebaseUser = await loginWithEmail(credentials);
    // In demo mode (isFirebaseConfigured = false) loginWithEmail returns a
    // plain object, so we must set the user manually.
    if (!isFirebaseConfigured) {
      setUser(firebaseUser);
    }
    // In real Firebase mode, onAuthStateChanged fires automatically, so we
    // don't need to call setUser here.
    return firebaseUser;
  }, []);

  const register = useCallback(async (values) => {
    const firebaseUser = await registerWithEmail(values);
    if (!isFirebaseConfigured) {
      setUser(firebaseUser);
    }
    return firebaseUser;
  }, []);

  const resetPassword = useCallback(async (email) => {
    return requestPasswordReset(email);
  }, []);

  const handleLogout = useCallback(async () => {
    await logout();
    // In demo mode, manually clear the user since there's no Firebase listener
    if (!isFirebaseConfigured) {
      setUser(null);
    }
    // In Firebase mode, onAuthStateChanged will fire with null automatically
  }, []);

  // Update the current user's display name and refresh local state
  const updateName = useCallback(async (newName) => {
    await updateDisplayName(newName);
    // Force a local state refresh so components re-render with the new name.
    // In Firebase mode auth.currentUser is mutated in-place, so we clone it.
    setUser((prev) => prev ? { ...prev, displayName: newName } : prev);
  }, []);

  // Only used in demo mode — lets the user enter the app without Firebase
  const enterDemo = useCallback(() => {
    setUser(DEMO_USER);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      resetPassword,
      logout: handleLogout,
      updateName,
      enterDemo,
    }),
    [user, loading, login, register, resetPassword, handleLogout, updateName, enterDemo],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
