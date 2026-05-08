import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Users, Plus, Wallet, Trash2, Crown, Shield } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { Skeleton } from "../components/ui/Skeleton";
import { useAuth } from "../context/AuthContext";
import { useGroups } from "../features/groups/useGroups";
import { useExpenses } from "../features/expenses/useExpenses";
import { GroupFormModal } from "../features/groups/GroupFormModal";
import { isGroupOwner } from "../features/groups/groupAccess";
import { useToast } from "../context/ToastContext";
import { toCurrency } from "../utils/format";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export const GroupsPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const groups = useGroups(user.uid);
  const [open, setOpen] = useState(false);

  // Feed all accessible group IDs to useExpenses so group spend totals
  // include contributions from every member, not only the current user.
  const groupIds = useMemo(
    () => groups.data.map((g) => g.id),
    [groups.data],
  );
  const expenses = useExpenses(user.uid, groupIds);

  if (groups.error) {
    return <ErrorState message={groups.error} onRetry={groups.refresh} />;
  }

  const computeGroupTotal = (groupId) =>
    expenses.data
      .filter((row) => row.groupId === groupId)
      .reduce((sum, row) => sum + Number(row.amount || 0), 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Groups</h1>
          <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">
            Collaborative expense tracking with friends and family.
          </p>
        </div>
        <Button size="md" className="btn-premium font-bold" onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Create Group
        </Button>
      </div>

      {/* Loading skeletons */}
      {groups.loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-72 w-full rounded-2xl" />
          ))}
        </div>
      ) : groups.data.length === 0 ? (
        <EmptyState
          title="No groups yet"
          description="Create your first group to split expenses with roommates, travel teams, or projects."
          actionLabel="Create group"
          onAction={() => setOpen(true)}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.data.map((group, idx) => {
            const owned = isGroupOwner(group, user.uid);
            const total = computeGroupTotal(group.id);
            const memberCount = group.members?.length ?? 0;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="surface group relative p-6 hover:shadow-xl transition-all"
              >
                {/* Header row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-4">
                    {/* Group avatar */}
                    <div
                      className="h-12 w-12 rounded-2xl flex items-center justify-center"
                      style={{
                        background: owned
                          ? "rgb(var(--primary) / 0.15)"
                          : "rgb(var(--bg-muted))",
                        color: owned
                          ? "rgb(var(--primary))"
                          : "rgb(var(--text-muted))",
                      }}
                    >
                      <Users className="h-6 w-6" />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold leading-tight">{group.name}</h2>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-[rgb(var(--text-muted))]">
                          {group.splitMethod}
                        </p>
                        <span className="h-1 w-1 rounded-full bg-[rgb(var(--border))]" />
                        <p className="text-[10px] font-mono uppercase tracking-widest text-[rgb(var(--text-muted))]">
                          {memberCount} member{memberCount !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Ownership badge */}
                  {owned ? (
                    <Badge tone="success" className="flex items-center gap-1 shrink-0">
                      <Crown className="h-3 w-3" />
                      Owner
                    </Badge>
                  ) : (
                    <Badge tone="neutral" className="flex items-center gap-1 shrink-0">
                      <Shield className="h-3 w-3" />
                      Member
                    </Badge>
                  )}
                </div>

                {/* Group spend + avatar stack */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))] uppercase tracking-wider">
                      <Wallet className="h-3 w-3" /> Group Spend
                    </div>
                    <span className="font-mono font-bold text-lg">
                      {expenses.loading ? (
                        <span className="inline-block h-5 w-20 rounded bg-[rgb(var(--bg-muted))] animate-pulse" />
                      ) : (
                        toCurrency(total)
                      )}
                    </span>
                  </div>

                  {/* Member avatars */}
                  {group.members?.length > 0 && (
                    <div className="flex -space-x-2 overflow-hidden">
                      {group.members.slice(0, 4).map((member, i) => (
                        <div
                          key={i}
                          title={member}
                          className="inline-flex h-8 w-8 rounded-full ring-2 ring-[rgb(var(--bg-elevated))] bg-[rgb(var(--bg-muted))] items-center justify-center text-[10px] font-bold uppercase"
                        >
                          {(member[0] || "?").toUpperCase()}
                        </div>
                      ))}
                      {group.members.length > 4 && (
                        <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-[rgb(var(--bg-elevated))] bg-[rgb(var(--primary))] items-center justify-center text-[10px] font-bold text-[rgb(var(--primary-contrast))]">
                          +{group.members.length - 4}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1 font-bold h-10"
                    onClick={() =>
                      toast.info(
                        "Group dashboard coming soon",
                        `Detailed insights for "${group.name}" will be available in the next update.`,
                      )
                    }
                  >
                    Dashboard
                  </Button>

                  {/* Only group owners may delete */}
                  {owned && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-10 px-3 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--danger))] hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                      aria-label={`Delete ${group.name}`}
                      onClick={async () => {
                        await groups.remove(group.id);
                        toast.info("Group deleted", `"${group.name}" has been removed.`);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* "New Group" dashed card */}
          <button
            onClick={() => setOpen(true)}
            className="border-2 border-dashed border-[rgb(var(--border))] rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-[rgb(var(--primary))] hover:bg-[rgb(var(--bg-muted))]/50 transition-all group"
          >
            <div className="h-12 w-12 rounded-full bg-[rgb(var(--bg-muted))] flex items-center justify-center text-[rgb(var(--text-muted))] group-hover:scale-110 group-hover:bg-[rgb(var(--primary)/0.15)] group-hover:text-[rgb(var(--primary))] transition-all">
              <Plus className="h-6 w-6" />
            </div>
            <div className="text-center">
              <p className="font-bold">New Group</p>
              <p className="text-xs text-[rgb(var(--text-muted))]">Split bills with anyone</p>
            </div>
          </button>
        </div>
      )}

      <GroupFormModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={groups.create}
      />
    </div>
  );
};
