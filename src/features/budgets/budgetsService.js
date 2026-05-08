import { createRecord, listRecords, removeRecord, updateRecord } from "../../services/dataService";

const KEY = "budgets";

export const getBudgets = (userId) => listRecords({ key: KEY, userId, orderField: "month" });
export const addBudget = (userId, payload) => createRecord({ key: KEY, userId, payload });
export const editBudget = (id, payload) => updateRecord({ key: KEY, id, payload });
export const deleteBudget = (id) => removeRecord({ key: KEY, id });
