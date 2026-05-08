import { useEffect, useState } from "react";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { searchUsersByEmail } from "./usersService";

/**
 * Debounced Firestore user search by email prefix.
 * Skips search when the query is fewer than 2 characters.
 * Cancels stale in-flight fetches on query change.
 *
 * @param {string} query
 * @returns {{ users: Array, loading: boolean, error: string }}
 */
export const useUserSearch = (query) => {
  const debouncedQuery = useDebouncedValue(query, 300);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    if (trimmed.length < 2) {
      setUsers([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const results = await searchUsersByEmail(trimmed);
        if (!cancelled) setUsers(results);
      } catch (err) {
        if (!cancelled) setError(err?.message || "Search failed");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  return { users, loading, error };
};
