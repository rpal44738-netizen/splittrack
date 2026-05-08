import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { CATEGORY_OPTIONS, PAYMENT_METHOD_OPTIONS } from "../../constants/app";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Textarea } from "../../components/ui/Textarea";
import { Field } from "../../components/forms/Field";
import { Modal } from "../../components/modals/Modal";

const defaults = {
  title: "",
  amount: "",
  category: CATEGORY_OPTIONS[0],
  date: new Date().toISOString().slice(0, 10),
  paymentMethod: PAYMENT_METHOD_OPTIONS[0],
  notes: "",
  groupId: "",
  recurring: false,
};

export const ExpenseFormModal = ({ open, onClose, onSubmit, groups, editing }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({ defaultValues: defaults });

  useEffect(() => {
    if (editing) {
      reset({
        ...editing,
        amount: String(editing.amount ?? ""),
      });
      return;
    }
    reset(defaults);
  }, [editing, reset]);

  const submit = async (values) => {
    await onSubmit({
      ...values,
      amount: Number(values.amount),
      recurring: Boolean(values.recurring),
    });
    onClose();
  };

  return (
    <Modal open={open} title={editing ? "Edit Expense" : "Add Expense"} onClose={onClose}>
      <form className="space-y-4" onSubmit={handleSubmit(submit)}>
        <Field label="Title" htmlFor="expense-title">
          <Input id="expense-title" {...register("title", { required: true })} />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Amount" htmlFor="expense-amount">
            <Input id="expense-amount" type="number" step="0.01" min="0" {...register("amount", { required: true })} />
          </Field>

          <Field label="Date" htmlFor="expense-date">
            <Input id="expense-date" type="date" {...register("date", { required: true })} />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Category" htmlFor="expense-category">
            <Select id="expense-category" {...register("category")}>
              {CATEGORY_OPTIONS.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Payment method" htmlFor="expense-payment-method">
            <Select id="expense-payment-method" {...register("paymentMethod")}>
              {PAYMENT_METHOD_OPTIONS.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="Group" htmlFor="expense-group">
          <Select id="expense-group" {...register("groupId")}>
            <option value="">Personal</option>
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Notes" htmlFor="expense-notes">
          <Textarea id="expense-notes" {...register("notes")} />
        </Field>

        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-300" {...register("recurring")} />
          Recurring expense
        </label>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {editing ? "Save changes" : "Create expense"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
