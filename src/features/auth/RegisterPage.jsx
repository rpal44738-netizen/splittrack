import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Field } from "../../components/forms/Field";
import { useAuth } from "../../context/AuthContext";
import { registerSchema } from "./authSchemas";
import { CodeXml, Globe, AlertCircle } from "lucide-react";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [password, setPassword] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values) => {
    try {
      setServerError("");
      await registerUser(values);
      navigate("/app/dashboard", { replace: true });
    } catch (error) {
      setServerError(error?.message || "Could not create account. Please try again.");
    }
  };

  // Password strength indicator
  const getStrength = (pw) => {
    if (!pw) return 0;
    if (pw.length < 6) return 1;
    if (pw.length < 10) return 2;
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) return 4;
    return 3;
  };

  const strength = getStrength(password);
  const strengthLabels = ["", "Too short", "Weak", "Okay", "Strong"];
  const strengthColors = ["", "bg-red-500", "bg-orange-500", "bg-blue-500", "bg-[rgb(var(--success))]"];
  const strengthTextColors = ["", "text-red-500", "text-orange-500", "text-blue-500", "text-[rgb(var(--success))]"];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Create account</h1>
        <p className="text-sm text-[rgb(var(--text-muted))]">
          Free forever · No credit card required.
        </p>
      </div>

      {/* Social sign-in buttons (UI stubs) */}
      <div className="grid grid-cols-2 gap-4">
        <Button variant="secondary" className="h-11 font-semibold" type="button" disabled>
          <Globe className="h-4 w-4 mr-2" /> Google
        </Button>
        <Button variant="secondary" className="h-11 font-semibold" type="button" disabled>
          <CodeXml className="h-4 w-4 mr-2" /> Github
        </Button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-[rgb(var(--border))]" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[rgb(var(--bg))] px-2 text-[rgb(var(--text-muted))] font-mono tracking-widest">
            or register with email
          </span>
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Field label="Full name" htmlFor="register-name" error={errors.name?.message}>
          <Input
            id="register-name"
            placeholder="Ellis Marin"
            className="h-11"
            autoComplete="name"
            {...register("name")}
          />
        </Field>

        <Field label="Email" htmlFor="register-email" error={errors.email?.message}>
          <Input
            id="register-email"
            type="email"
            placeholder="you@example.com"
            className="h-11"
            autoComplete="email"
            {...register("email")}
          />
        </Field>

        <Field label="Password" htmlFor="register-password" error={errors.password?.message}>
          <Input
            id="register-password"
            type="password"
            placeholder="At least 8 characters"
            className="h-11"
            autoComplete="new-password"
            {...register("password", {
              onChange: (e) => setPassword(e.target.value),
            })}
          />
          {password && (
            <div className="mt-2 space-y-1.5">
              <div className="flex gap-1 h-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-colors ${
                      i <= strength ? strengthColors[strength] : "bg-[rgb(var(--bg-muted))]"
                    }`}
                  />
                ))}
              </div>
              {strength > 0 && (
                <p className={`text-[10px] font-mono uppercase tracking-wider ${strengthTextColors[strength]}`}>
                  {strengthLabels[strength]}
                </p>
              )}
            </div>
          )}
        </Field>

        <Field
          label="Confirm password"
          htmlFor="register-confirm-password"
          error={errors.confirmPassword?.message}
        >
          <Input
            id="register-confirm-password"
            type="password"
            placeholder="Repeat your password"
            className="h-11"
            autoComplete="new-password"
            {...register("confirmPassword")}
          />
        </Field>

        <div className="flex items-start gap-2 py-2">
          <input
            type="checkbox"
            id="terms"
            required
            className="mt-1 h-4 w-4 rounded border-[rgb(var(--border))]"
          />
          <label htmlFor="terms" className="text-xs text-[rgb(var(--text-muted))] leading-relaxed">
            I agree to the{" "}
            <a href="#" className="text-[rgb(var(--primary))] font-semibold">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[rgb(var(--primary))] font-semibold">
              Privacy Policy
            </a>
            .
          </label>
        </div>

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
          Create account
        </Button>
      </form>

      <p className="text-sm text-center text-[rgb(var(--text-muted))]">
        Already have an account?{" "}
        <Link
          to="/auth/login"
          className="font-bold text-[rgb(var(--text))] hover:text-[rgb(var(--primary))] transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
};
