import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Field } from "../../components/forms/Field";
import { useAuth } from "../../context/AuthContext";
import { forgotSchema } from "./authSchemas";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export const ForgotPasswordPage = () => {
  const { resetPassword } = useAuth();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (values) => {
    try {
      setServerError("");
      await resetPassword(values.email);
    } catch (error) {
      setServerError(error?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Reset password</h1>
        <p className="text-sm text-[rgb(var(--text-muted))]">
          We'll send reset instructions to your inbox.
        </p>
      </div>

      {isSubmitSuccessful && !serverError ? (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-[rgb(var(--success))]/10 border border-[rgb(var(--success))]/20">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[rgb(var(--success))] mt-0.5" />
          <div>
            <p className="text-sm font-bold text-[rgb(var(--text))]">Check your inbox</p>
            <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5">
              If that email exists in our system, a reset link has been sent.
            </p>
          </div>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Field label="Email address" htmlFor="forgot-email" error={errors.email?.message}>
            <Input
              id="forgot-email"
              type="email"
              placeholder="you@example.com"
              className="h-11"
              autoComplete="email"
              {...register("email")}
            />
          </Field>

          {serverError ? (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-xs text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          ) : null}

          <Button
            className="w-full h-11 font-bold btn-premium"
            type="submit"
            loading={isSubmitting}
          >
            Send reset link
          </Button>
        </form>
      )}

      <Link
        to="/auth/login"
        className="inline-flex items-center text-sm font-semibold text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))] transition-colors"
      >
        ← Back to sign in
      </Link>
    </div>
  );
};
