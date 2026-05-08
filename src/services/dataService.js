import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/client";
import { mockBudgets, mockExpenses, mockGroups, mockReports } from "../constants/mockData";

// ---------------------------------------------------------------------------
// localStorage keys — used in demo / offline mode
// ---------------------------------------------------------------------------
const LOCAL_KEYS = {
  expenses: "splittrack.expenses",
  groups: "splittrack.groups",
  budgets: "splittrack.budgets",
  reports: "splittrack.reports",
};

const SEEDS = {
  expenses: mockExpenses,
  groups: mockGroups,
  budgets: mockBudgets,
  reports: mockReports,
};

// ---------------------------------------------------------------------------
// localStorage helpers
// ---------------------------------------------------------------------------
const readLocal = (key) => {
  const raw = localStorage.getItem(LOCAL_KEYS[key]);
  if (!raw) {
    localStorage.setItem(LOCAL_KEYS[key], JSON.stringify(SEEDS[key]));
    return SEEDS[key];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return SEEDS[key];
  }
};

const writeLocal = (key, data) => {
  localStorage.setItem(LOCAL_KEYS[key], JSON.stringify(data));
};

const makeId = () => `id-${crypto.randomUUID()}`;

// ---------------------------------------------------------------------------
// Generic CRUD — transparently switches between Firestore and localStorage
// ---------------------------------------------------------------------------

/**
 * Fetch all records in a collection owned by userId.
 *
 * @param {{ key: string, userId: string, orderField?: string }} options
 * @returns {Promise<object[]>}
 */
export const listRecords = async ({ key, userId, orderField = "date" }) => {
  if (!isFirebaseConfigured) {
    return readLocal(key).filter(
      (item) => item.userId === userId || item.userId === "demo-user",
    );
  }

  const q = query(
    collection(db, key),
    where("userId", "==", userId),
    orderBy(orderField, "desc"),
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/**
 * Create a new document in a collection.
 * Adds userId, createdAt, and updatedAt automatically.
 *
 * @param {{ key: string, payload: object, userId: string }} options
 * @returns {Promise<object>} The created record including its id.
 */
export const createRecord = async ({ key, payload, userId }) => {
  const data = { ...payload, userId };

  if (!isFirebaseConfigured) {
    const current = readLocal(key);
    const next = [{ ...data, id: makeId(), createdAt: new Date().toISOString() }, ...current];
    writeLocal(key, next);
    return next[0];
  }

  const ref = await addDoc(collection(db, key), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return { id: ref.id, ...data };
};

/**
 * Update fields on an existing document.
 * Automatically bumps updatedAt.
 *
 * @param {{ key: string, id: string, payload: object }} options
 * @returns {Promise<object>} The updated record.
 */
export const updateRecord = async ({ key, id, payload }) => {
  if (!isFirebaseConfigured) {
    const current = readLocal(key);
    const next = current.map((row) => (row.id === id ? { ...row, ...payload } : row));
    writeLocal(key, next);
    return next.find((row) => row.id === id);
  }

  await updateDoc(doc(db, key, id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });

  return { id, ...payload };
};

/**
 * Delete a document by id.
 *
 * @param {{ key: string, id: string }} options
 * @returns {Promise<true>}
 */
export const removeRecord = async ({ key, id }) => {
  if (!isFirebaseConfigured) {
    const current = readLocal(key);
    const next = current.filter((row) => row.id !== id);
    writeLocal(key, next);
    return true;
  }

  await deleteDoc(doc(db, key, id));
  return true;
};
