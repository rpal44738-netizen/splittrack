import { collection, getDocs, query, where } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../../firebase/client";
import { createRecord, listRecords, removeRecord, updateRecord } from "../../services/dataService";

const KEY = "groups";

/**
 * Fetches every group the user can access:
 *   - groups the user owns  (userId == uid)
 *   - groups the user was invited to  (memberIds array-contains uid)
 *
 * In demo / localStorage mode the existing listRecords call already surfaces
 * all "demo-user" groups, so no extra logic is required there.
 *
 * In Firestore mode two parallel queries are merged and deduplicated
 * client-side (Firestore cannot OR-combine these predicates in a single query).
 *
 * @param {string} userId
 * @returns {Promise<object[]>} Sorted by name.
 */
export const getGroupsForUser = async (userId) => {
  if (!isFirebaseConfigured) {
    return listRecords({ key: KEY, userId, orderField: "name" });
  }

  // Run owned-groups query (never fails — simple equality filter, no composite index needed)
  const ownedSnap = await getDocs(
    query(collection(db, KEY), where("userId", "==", userId)),
  );

  // Run shared-groups query separately so a failure (e.g. missing composite index
  // or a permission edge-case) never prevents the user's own groups from loading.
  let sharedDocs = [];
  try {
    const sharedSnap = await getDocs(
      query(collection(db, KEY), where("memberIds", "array-contains", userId)),
    );
    sharedDocs = sharedSnap.docs;
  } catch (err) {
    // Shared-group query failed (likely a missing Firestore index).
    // Fall back to showing only owned groups so the dashboard remains usable.
    console.warn("[groupsService] shared-group query failed, showing owned only:", err.message);
  }

  const seen = new Set();
  return [...ownedSnap.docs, ...sharedDocs]
    .filter((d) => {
      if (seen.has(d.id)) return false;
      seen.add(d.id);
      return true;
    })
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.name || "").localeCompare(b.name || ""));
};

// Alias keeps existing useGroups import working without changes
export const getGroups = getGroupsForUser;

export const addGroup = (userId, payload) =>
  createRecord({ key: KEY, userId, payload });

export const editGroup = (id, payload) => updateRecord({ key: KEY, id, payload });

export const deleteGroup = (id) => removeRecord({ key: KEY, id });
