import { useAsyncResource } from "../../hooks/useAsyncResource";
import { addBudget, deleteBudget, editBudget, getBudgets } from "./budgetsService";

export const useBudgets = (userId) => {
  const resource = useAsyncResource(() => getBudgets(userId), [userId]);

  const create = async (payload) => {
    const optimistic = { ...payload, id: `tmp-${crypto.randomUUID()}`, userId };
    resource.setData((prev) => [optimistic, ...prev]);

    try {
      const created = await addBudget(userId, payload);
      resource.setData((prev) =>
        [created, ...prev.filter((row) => row.id !== optimistic.id)],
      );
      return created;
    } catch (error) {
      resource.setData((prev) => prev.filter((row) => row.id !== optimistic.id));
      throw error;
    }
  };

  const update = async (id, payload) => {
    const previous = resource.data;
    resource.setData((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...payload } : row)),
    );
    try {
      await editBudget(id, payload);
    } catch (error) {
      resource.setData(previous);
      throw error;
    }
  };

  const remove = async (id) => {
    const previous = resource.data;
    resource.setData((prev) => prev.filter((row) => row.id !== id));
    try {
      await deleteBudget(id);
    } catch (error) {
      resource.setData(previous);
      throw error;
    }
  };

  return { ...resource, create, update, remove };
};
