import { useState } from "react";
import { Button } from "../components/ui/Button";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useUiStore } from "../store/uiStore";
import { useToast } from "../context/ToastContext";
import { Moon, Bell, Trash2, Shield, User, Smartphone, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const SettingsPage = () => {
  const theme = useUiStore((state) => state.theme);
  const toast = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">
          Manage your account preferences and application settings.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ── Appearance ── */}
        <div className="surface p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-[rgb(var(--bg-muted))] text-[rgb(var(--text-muted))] flex items-center justify-center">
              <Moon className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold">Appearance</h2>
          </div>
          <p className="text-sm text-[rgb(var(--text-muted))] mb-6">
            Customize how SplitTrack looks on your device. Currently using{" "}
            <span className="font-bold text-[rgb(var(--text))] uppercase">{theme}</span> mode.
          </p>
          <div className="flex items-center justify-between p-4 bg-[rgb(var(--bg-muted))] rounded-xl">
            <span className="text-sm font-medium">Switch Theme</span>
            <ThemeToggle />
          </div>
        </div>

        {/* ── Notifications ── */}
        <div className="surface p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
              <Bell className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold">Notifications</h2>
          </div>
          <p className="text-sm text-[rgb(var(--text-muted))] mb-6">
            Control when and how you receive alerts about your spending and group activity.
          </p>
          <Button
            variant="secondary"
            className="w-full font-bold"
            onClick={() =>
              toast.info(
                "Coming soon",
                "Notification preferences will be available in an upcoming update.",
              )
            }
          >
            Manage Notifications
          </Button>
        </div>

        {/* ── Security & Privacy ── */}
        <div className="surface p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold">Security &amp; Privacy</h2>
          </div>
          <p className="text-sm text-[rgb(var(--text-muted))] mb-6">
            Manage your password, two-factor authentication, and data privacy settings.
          </p>
          <div className="space-y-3">
            <Button
              variant="secondary"
              className="w-full font-bold justify-start"
              onClick={() =>
                toast.info(
                  "Coming soon",
                  "Profile editing (display name, avatar) will be available shortly.",
                )
              }
            >
              <User className="h-4 w-4 mr-2" /> Update Profile
            </Button>
            <Button
              variant="secondary"
              className="w-full font-bold justify-start"
              onClick={() =>
                toast.info(
                  "Coming soon",
                  "Two-factor authentication will be added in a future release.",
                )
              }
            >
              <Smartphone className="h-4 w-4 mr-2" /> Two-Factor Auth
            </Button>
          </div>
        </div>

        {/* ── Danger Zone ── */}
        <div className="surface p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
              <Trash2 className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold">Danger Zone</h2>
          </div>
          <p className="text-sm text-[rgb(var(--text-muted))] mb-6">
            Permanent actions regarding your account and data. Be careful — these cannot be undone.
          </p>

          <AnimatePresence mode="wait">
            {!confirmDelete ? (
              <motion.div key="ask" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Button
                  variant="danger"
                  className="w-full font-bold"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete Account &amp; Data
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-sm">
                  <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    This will permanently delete your account and all associated data. This action
                    <strong> cannot be reversed</strong>.
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    className="flex-1 font-bold"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1 font-bold"
                    onClick={() => {
                      setConfirmDelete(false);
                      toast.warning(
                        "Account deletion not available",
                        "Please contact support to permanently delete your account and data.",
                        6000,
                      );
                    }}
                  >
                    Yes, delete everything
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
