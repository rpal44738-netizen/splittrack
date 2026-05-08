import { createRecord, listRecords } from "../../services/dataService";

const KEY = "reports";

export const getReports = (userId) => listRecords({ key: KEY, userId, orderField: "createdAt" });
export const createReport = (userId, payload) => createRecord({ key: KEY, userId, payload });
