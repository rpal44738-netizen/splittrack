import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { requestPasswordReset } from "../../services/authService";
import { Modal } from "./Modal";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Field } from "../forms/Field";
import { User, Mail, Lock, Shield, Camera } from "lucide-react";

export const ProfileModal = ({ open, onClose }) => {
  const { user, updateName } = useAuth();
  const toast = useToast();

  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [savingName, setSavingName] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);

  const handleSaveName = async () => {
    const trimmed = displayName.trim();
    if (!trimmed) {
      toast.error("Name is required", "Please enter a display name.");
      return;
    }
    if (trimmed === user?.displayName) {
      toast.info("No changes", "Your display name is already set to that.");
      return;
    }
    setSavingName(true);
    try {
      await updateName(trimmed);
      toast.success("Profile updated", `Display name changed to "${trimmed}".`);
    } catch (err) {
      toast.error("Update failed", err?.message || "Could not update your name.");
    } finally {
      setSavingName(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!user?.email) return;
    setSendingReset(true);
    try {
      await requestPasswordReset(user.email);
      toast.success(
        "Password reset sent",
        `We've emailed a reset link to ${user.email}. Check your inbox.`,
        6000,
      );
    } catch (err) {
      toast.error("Failed to send", err?.message || "Could not send reset email.");
    } finally {
      setSendingReset(false);
    }
  };

  // Avatar initial — first char of display name or email
  const initial = (user?.displayName?.[0] || user?.email?.[0] || "U").toUpperCase();

  return (
    <Modal open={open} onClose={onClose} title="Profile Settings">
      <div className="space-y-6">

        {/* ── Avatar row ── */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="h-16 w-16 rounded-2xl bg-[rgb(var(--primary))] flex items-center justify-center text-2xl font-bold text-[rgb(var(--primary-contrast))] shrink-0 select-none">
              {initial}
            </div>
            {/* Camera badge — decorative only (photo upload is a future feature) */}
            <button
              className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-[rgb(var(--bg-elevated))] border border-[rgb(var(--border))] flex items-center justify-center text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))] transition-colors"
              onClick={() => toast.info("Coming soon", "Photo upload will be available in a future update.")}
              title="Change avatar"
            >
              <Camera className="h-3 w-3" />
            </button>
          </div>
          <div>
            <p className="font-bold text-base">{user?.displayName || "No name set"}</p>
            <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5">{user?.email}</p>
            <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[rgb(var(--primary)/0.15)] text-[rgb(var(--primary))]">
              Pro Account
            </span>
          </div>
        </div>

        <div className="h-px bg-[rgb(var(--border))]" />

        {/* ── Display name ── */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[rgb(var(--text-muted))] uppercase tracking-widest">
            <User className="h-3.5 w-3.5" /> Display Name
          </div>
          <div className="flex gap-2">
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
            />
            <Button
              onClick={handleSaveName}
              loading={savingName}
              className="shrink-0"
            >
              Save
            </Button>
          </div>
        </div>

        {/* ── Email (read-only) ── */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[rgb(var(--text-muted))] uppercase tracking-widest">
            <Mail className="h-3.5 w-3.5" /> Email Address
          </div>
          <div className="flex items-center gap-3 px-4 py-3 bg-[rgb(var(--bg-muted))] rounded-xl">
            <span className="text-sm flex-1 font-medium">{user?.email || "—"}</span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-[rgb(var(--text-muted))]">
              Read-only
            </span>
          </div>
          <p className="text-[11px] text-[rgb(var(--text-muted))] leading-relaxed">
            Email changes require re-authentication. Contact support if you need to update your email.
          </p>
        </div>

        <div className="h-px bg-[rgb(var(--border))]" />

        {/* ── Password reset ── */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[rgb(var(--text-muted))] uppercase tracking-widest">
            <Lock className="h-3.5 w-3.5" /> Password
          </div>
          <div className="flex items-center justify-between p-4 bg-[rgb(var(--bg-muted))] rounded-xl">
            <div>
              <p className="text-sm font-bold">Change Password</p>
              <p className="text-[11px] text-[rgb(var(--text-muted))] mt-0.5">
                We'll send a reset link to {user?.email}
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              loading={sendingReset}
              onClick={handlePasswordReset}
              className="shrink-0 font-bold"
            >
              <Lock className="h-3.5 w-3.5 mr-1.5" /> Send Link
            </Button>
          </div>
        </div>

        {/* ── 2FA stub ── */}
        <div className="flex items-center justify-between p-4 bg-[rgb(var(--bg-muted))] rounded-xl">
          <div className="flex items-center gap-3">
            <Shield className="h-4 w-4 text-blue-500" />
            <div>
              <p className="text-sm font-bold">Two-Factor Auth</p>
              <p className="text-[11px] text-[rgb(var(--text-muted))] mt-0.5">Extra layer of security</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="font-bold shrink-0"
            onClick={() => toast.info("Coming soon", "Two-factor authentication will be available in a future release.")}
          >
            Enable
          </Button>
        </div>

        <div className="flex justify-end">
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </div>
      </div>
    </Modal>
  );
};
