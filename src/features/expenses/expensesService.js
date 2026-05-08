import { collection, getDocs, query, where } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/client";
import { createRecord, listRecords, removeRecord, updateRecord } from "../../services/dataService";
import { mockExpenses } from "../../constants/mockData";

const KEY = "expenses";
const LOCAL_KEY = "splittrack.expenses";

// ---------------------------------------------------------------------------
// Local helpers
// ---------------------------------------------------------------------------

const readLocalExpenses = () => {
  const raw = localStorage.getItem(LOCAL_KEY);
  if (!raw) return mockExpenses;
  try {
    return JSON.parse(raw);
  } catch {
    return mockExpenses;
  }
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export const getExpenses = (userId) =>
  listRecords({ key: KEY, userId, orderField: "date" });

export const addExpense = (userId, payload) =>
  createRecord({ key: KEY, userId, payload });

export const editExpense = (id, payload) =>
  updateRecord({ key: KEY, id, payload });

export const deleteExpense = (id) => removeRecord({ key: KEY, id });

/**
 * Fetches every expense that belongs to any of the given groups,
 * regardless of which user created it.
 *
 * Firestore requires updated security rules so group members can read
 * group-scoped expenses (see firestore.rules canReadGroupExpense).
 *
 * Chunks group IDs into batches of 30 to stay within Firestore's
 * "in" operator limit.
 *
 * @param {string[]} groupIds
 * @returns {Promise<object[]>}
 */
export const getExpensesForGroups = async (groupIds) => {
  if (!groupIds || groupIds.length === 0) return [];

  if (!isFirebaseConfigured) {
    return readLocalExpenses().filter(
      (e) => e.groupId && groupIds.includes(e.groupId),
    );
  }

  // Chunk into batches of 30 (Firestore "in" operator limit)
  const chunks = [];
  for (let i = 0; i < groupIds.length; i += 30) {
    chunks.push(groupIds.slice(i, i + 30));
  }

  try {
    // No orderBy — avoids the composite index requirement on (groupId, date).
    // Sorting is handled client-side in loadAccessibleExpenses (useExpenses.js).
    const snaps = await Promise.all(
      chunks.map((chunk) =>
        getDocs(
          query(
            collection(db, KEY),
            where("groupId", "in", chunk),
          ),
        ),
      ),
    );

    return snaps.flatMap((snap) =>
      snap.docs.map((d) => ({ id: d.id, ...d.data() })),
    );
  } catch (err) {
    // Graceful fallback: return empty array so the user's own expenses still render.
    console.warn("[expensesService] getExpensesForGroups failed, returning []:", err.message);
    return [];
  }
};
