/**
 * Converts Firebase Auth error codes into user-friendly messages.
 * Never expose raw Firebase codes to users.
 */
const AUTH_ERROR_MAP = {
  "auth/invalid-credential": "Incorrect email or password. Please try again.",
  "auth/invalid-email": "That doesn't look like a valid email address.",
  "auth/user-disabled": "This account has been disabled. Contact support.",
  "auth/user-not-found": "No account found with that email.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": "Password must be at least 6 characters long.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed": "Network error. Check your connection and try again.",
  "auth/popup-closed-by-user": "Sign-in cancelled. Please try again.",
  "auth/operation-not-allowed": "This sign-in method is not enabled.",
  "auth/requires-recent-login": "Please sign in again to complete this action.",
  "auth/expired-action-code": "This link has expired. Please request a new one.",
  "auth/invalid-action-code": "This link is invalid or has already been used.",
};

/**
 * Normalizes any Firebase or generic error into a user-facing string.
 * @param {unknown} error
 * @returns {string}
 */
export const normalizeFirebaseError = (error) => {
  if (!error) return "Something went wrong. Please try again.";

  // Firebase errors carry a .code property
  if (error?.code && AUTH_ERROR_MAP[error.code]) {
    return AUTH_ERROR_MAP[error.code];
  }

  // Fallback to the error's message if it exists and isn't a raw Firebase code
  if (error?.message && !error.message.includes("Firebase:")) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};
