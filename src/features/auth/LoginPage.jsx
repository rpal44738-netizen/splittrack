import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Field } from "../../components/forms/Field";
import { useAuth } from "../../context/AuthContext";
import { loginSchema } from "./authSchemas";
import { CodeXml, Globe, AlertCircle } from "lucide-react";

export const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login, enterDemo } = useAuth();

  // Redirect back to the page the user tried to visit before being sent to login
  const from = location.state?.from || "/app/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  const onSubmit = async (values) => {
    try {
      setServerError("");
      await login(values);
      navigate(from, { replace: true });
    } catch (error) {
      // error.message has already been normalized by authService
      setServerError(error?.message || "Unable to sign in. Please try again.");
    }
  };

  const handleDemoMode = () => {
    enterDemo();
    navigate("/app/dashboard", { replace: true });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-sm text-[rgb(var(--text-muted))]">
          Sign in to your SplitTrack account.
        </p>
      </div>

      {/* Social sign-in buttons (UI stubs — not yet wired to Firebase) */}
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
            or continue with email
          </span>
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Field label="Email" htmlFor="login-email" error={errors.email?.message}>
          <Input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            className="h-11"
            autoComplete="email"
            {...register("email")}
          />
        </Field>

        <Field label="Password" htmlFor="login-password" error={errors.password?.message}>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="h-11 pr-12"
              autoComplete="current-password"
              {...register("password")}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))] transition-colors"
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? "HIDE" : "SHOW"}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-[rgb(var(--text-muted))] cursor-pointer select-none">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-[rgb(var(--border))]"
              {...register("rememberMe")}
            />
            Keep me signed in
          </label>
          <Link
            to="/auth/forgot"
            className="text-sm font-semibold text-[rgb(var(--primary))] hover:underline"
          >
            Forgot password?
          </Link>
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
          Sign in
        </Button>

        <Button
          className="w-full h-11 font-semibold"
          type="button"
          variant="secondary"
          onClick={handleDemoMode}
        >
          Continue in demo mode
        </Button>
      </form>

      <p className="text-sm text-center text-[rgb(var(--text-muted))]">
        Don't have an account?{" "}
        <Link
          to="/auth/register"
          className="font-bold text-[rgb(var(--text))] hover:text-[rgb(var(--primary))] transition-colors"
        >
          Create one for free
        </Link>
      </p>
    </div>
  );
};
