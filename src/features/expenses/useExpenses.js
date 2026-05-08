import { useMemo } from "react";
import { useAsyncResource } from "../../hooks/useAsyncResource";
import {
  addExpense,
  deleteExpense,
  editExpense,
  getExpenses,
  getExpensesForGroups,
} from "./expensesService";

// ---------------------------------------------------------------------------
// Internal loader — merges the user's own expenses with shared group expenses
// ---------------------------------------------------------------------------

const loadAccessibleExpenses = async (userId, groupIds) => {
  const [own, grouped] = await Promise.all([
    getExpenses(userId),
    // .catch(() => []) ensures a group-expense failure never blocks own expenses
    getExpensesForGroups(groupIds).catch((err) => {
      console.warn("[useExpenses] group expense fetch failed, continuing with own expenses only:", err?.message);
      return [];
    }),
  ]);

  // Deduplicate: the current user may have created expenses that also appear
  // in the group expense query result.
  const seen = new Set(own.map((e) => e.id));
  const merged = [...own];
  grouped.forEach((e) => {
    if (!seen.has(e.id)) merged.push(e);
  });

  // Consistent descending-date sort across both sources
  return merged.sort((a, b) => {
    if ((a.date || "") > (b.date || "")) return -1;
    if ((a.date || "") < (b.date || "")) return 1;
    return 0;
  });
};

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * Loads the user's own expenses plus any expenses inside accessible groups.
 *
 * Callers that only want personal expenses can omit accessibleGroupIds;
 * it defaults to [] which is a no-op on the group expense query.
 *
 * @param {string} userId
 * @param {string[]} accessibleGroupIds   IDs of groups the user can access.
 */
export const useExpenses = (userId, accessibleGroupIds = []) => {
  // Represent groupIds as a stable string dep so useAsyncResource only
  // re-fetches when the list actually changes (not just its reference).
  const depsKey = accessibleGroupIds.join(",");

  const resource = useAsyncResource(
    () => loadAccessibleExpenses(userId, accessibleGroupIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [userId, depsKey],
  );

  const metrics = useMemo(() => {
    const total = resource.data.reduce(
      (sum, row) => sum + Number(row.amount || 0),
      0,
    );
    const recurring = resource.data.filter((row) => row.recurring).length;
    return { total, recurring, count: resource.data.length };
  }, [resource.data]);

  const create = async (payload) => {
    const optimistic = {
      ...payload,
      id: `tmp-${crypto.randomUUID()}`,
      userId,
    };
    resource.setData((prev) => [optimistic, ...prev]);

    try {
      const created = await addExpense(userId, payload);
      resource.setData((prev) => [
        created,
        ...prev.filter((row) => row.id !== optimistic.id),
      ]);
      return created;
    } catch (error) {
      resource.setData((prev) =>
        prev.filter((row) => row.id !== optimistic.id),
      );
      throw error;
    }
  };

  const update = async (id, payload) => {
    const previous = resource.data;
    resource.setData((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...payload } : row)),
    );
    try {
      await editExpense(id, payload);
    } catch (error) {
      resource.setData(previous);
      throw error;
    }
  };

  const remove = async (id) => {
    const previous = resource.data;
    resource.setData((prev) => prev.filter((row) => row.id !== id));
    try {
      await deleteExpense(id);
    } catch (error) {
      resource.setData(previous);
      throw error;
    }
  };

  return { ...resource, metrics, create, update, remove };
};
