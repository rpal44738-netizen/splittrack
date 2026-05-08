import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Search, UserCheck, X } from "lucide-react";
import { Modal } from "../../components/modals/Modal";
import { Field } from "../../components/forms/Field";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { SPLIT_METHODS } from "../../constants/app";
import { useUserSearch } from "./useUserSearch";
import { cn } from "../../utils/format";

export const GroupFormModal = ({ open, onClose, onSubmit }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [members, setMembers] = useState([]);
  const searchInputRef = useRef(null);

  const { users: searchResults, loading: searchLoading } = useUserSearch(searchQuery);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: { name: "", splitMethod: "equal" },
  });

  const handleClose = () => {
    reset();
    setSearchQuery("");
    setMembers([]);
    setShowDropdown(false);
    onClose();
  };

  const addMember = (user) => {
    if (!members.find((m) => m.email === user.email)) {
      setMembers((prev) => [...prev, user]);
    }
    setSearchQuery("");
    setShowDropdown(false);
    searchInputRef.current?.focus();
  };

  const removeMember = (email) => {
    setMembers((prev) => prev.filter((m) => m.email !== email));
  };

  const submit = async (values) => {
    await onSubmit({
      name: values.name,
      members: members.map((m) => m.email),
      memberIds: members.map((m) => m.uid),
      splitMethod: values.splitMethod,
    });
    handleClose();
  };

  // Exclude already-selected members from dropdown suggestions
  const suggestions = searchResults.filter(
    (u) => !members.find((m) => m.email === u.email),
  );

  const showSuggestions = showDropdown && searchQuery.trim().length >= 2;

  return (
    <Modal open={open} onClose={handleClose} title="Create group">
      <form className="space-y-4" onSubmit={handleSubmit(submit)}>

        {/* Group name */}
        <Field label="Group name" htmlFor="group-name" error={errors.name?.message}>
          <Input
            id="group-name"
            placeholder="Apartment 4B, Lisbon Trip…"
            {...register("name", { required: "Group name is required" })}
          />
        </Field>

        {/* Split method */}
        <Field label="Default split method" htmlFor="group-split">
          <Select id="group-split" {...register("splitMethod")}>
            {SPLIT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method.charAt(0).toUpperCase() + method.slice(1)}
              </option>
            ))}
          </Select>
        </Field>

        {/* Member search with autocomplete */}
        <Field
          label="Add members"
          htmlFor="member-search"
          hint={members.length === 0 ? "Search by email — type at least 2 characters" : undefined}
        >
          <div className="relative">
            {/* Search icon / spinner */}
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              {searchLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[rgb(var(--text-muted))]" />
              ) : (
                <Search className="h-4 w-4 text-[rgb(var(--text-muted))]" />
              )}
            </div>

            <Input
              id="member-search"
              ref={searchInputRef}
              className="pl-9"
              placeholder="Search by email…"
              value={searchQuery}
              autoComplete="off"
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              // Use setTimeout so mouseDown on a suggestion fires before blur hides the list
              onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
            />

            {/* Autocomplete dropdown */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.ul
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.13 }}
                  className="absolute z-50 mt-1 w-full overflow-hidden rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] shadow-lg"
                  role="listbox"
                  aria-label="User suggestions"
                >
                  {suggestions.length === 0 && !searchLoading ? (
                    <li className="px-4 py-3 text-sm text-center text-[rgb(var(--text-muted))]">
                      No users found for &ldquo;{searchQuery}&rdquo;
                    </li>
                  ) : (
                    suggestions.map((user) => (
                      <li key={user.uid} role="option">
                        <button
                          type="button"
                          // mouseDown fires before the input's onBlur, so the click registers
                          onMouseDown={() => addMember(user)}
                          className={cn(
                            "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm",
                            "hover:bg-[rgb(var(--bg-muted))] transition-colors",
                          )}
                        >
                          <span
                            className="h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold uppercase"
                            style={{
                              background: "rgb(var(--primary) / 0.15)",
                              color: "rgb(var(--primary))",
                            }}
                          >
                            {(user.displayName || user.email)[0]}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-medium truncate">
                              {user.displayName || user.email}
                            </span>
                            {user.displayName && (
                              <span className="block text-xs text-[rgb(var(--text-muted))] truncate">
                                {user.email}
                              </span>
                            )}
                          </span>
                          <UserCheck className="ml-auto h-4 w-4 shrink-0 text-[rgb(var(--primary))]" />
                        </button>
                      </li>
                    ))
                  )}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </Field>

        {/* Selected member chips */}
        <AnimatePresence>
          {members.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden"
            >
              <p className="mb-2 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">
                Members · {members.length}
              </p>
              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {members.map((member) => (
                    <motion.span
                      key={member.email}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.13 }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg-muted))] px-3 py-1 text-xs font-medium"
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full flex items-center justify-center text-[9px] font-bold uppercase"
                        style={{
                          background: "rgb(var(--primary))",
                          color: "rgb(var(--primary-contrast))",
                        }}
                      >
                        {(member.displayName || member.email)[0]}
                      </span>
                      <span className="max-w-[140px] truncate">
                        {member.displayName || member.email}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeMember(member.email)}
                        aria-label={`Remove ${member.email}`}
                        className="ml-0.5 rounded-full p-0.5 text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--border))] hover:text-[rgb(var(--text))] transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            Create group
          </Button>
        </div>
      </form>
    </Modal>
  );
};
