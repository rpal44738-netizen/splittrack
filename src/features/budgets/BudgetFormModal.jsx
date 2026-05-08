import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../components/modals/Modal";
import { Field } from "../../components/forms/Field";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { CATEGORY_OPTIONS } from "../../constants/app";

const defaults = {
  category: CATEGORY_OPTIONS[0],
  limit: "",
  month: new Date().toISOString().slice(0, 7),
  spent: "0",
};

export const BudgetFormModal = ({ open, onClose, onSubmit, editing }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({ defaultValues: defaults });

  // Populate form when editing an existing budget
  useEffect(() => {
    if (editing) {
      reset({
        category: editing.category,
        limit: String(editing.limit ?? ""),
        month: editing.month ?? new Date().toISOString().slice(0, 7),
        spent: String(editing.spent ?? "0"),
      });
      return;
    }
    reset(defaults);
  }, [editing, reset]);

  const submit = async (values) => {
    await onSubmit({
      ...values,
      limit: Number(values.limit),
      spent: Number(values.spent),
    });
    reset();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editing ? "Edit budget" : "Create budget"}>
      <form className="space-y-4" onSubmit={handleSubmit(submit)}>
        <Field label="Category" htmlFor="budget-category">
          <Select id="budget-category" {...register("category")}>
            {CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Spending limit" htmlFor="budget-limit">
            <Input id="budget-limit" type="number" min="0" step="1" {...register("limit", { required: true })} />
          </Field>
          <Field label="Current spent" htmlFor="budget-spent">
            <Input id="budget-spent" type="number" min="0" step="0.01" {...register("spent")} />
          </Field>
        </div>

        <Field label="Month" htmlFor="budget-month">
          <Input id="budget-month" type="month" {...register("month", { required: true })} />
        </Field>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {editing ? "Save changes" : "Create budget"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
