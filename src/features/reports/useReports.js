import { useAsyncResource } from "../../hooks/useAsyncResource";
import { createReport, getReports } from "./reportsService";

export const useReports = (userId) => {
  const resource = useAsyncResource(() => getReports(userId), [userId]);

  const create = async (payload) => {
    const created = await createReport(userId, payload);
    resource.setData((prev) => [created, ...prev]);
  };

  return { ...resource, create };
};
