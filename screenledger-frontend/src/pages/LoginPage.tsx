import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/layout/AuthLayout";
import { Button } from "../components/ui/Button";
import { FormField } from "../components/ui/FormField";
import { Input } from "../components/ui/Input";
import { login } from "../features/auth/api";
import { useAuth } from "../features/auth/auth-context";
import { type LoginFormValues, loginSchema } from "../features/auth/schemas";
import { getApiErrorMessage } from "../lib/api-error";

export function LoginPage() {
  const { setSession } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      setSession(response);
      navigate("/app", { replace: true });
    },
  });

  const onSubmit = handleSubmit((values) => mutation.mutate(values));

  return (
    <AuthLayout
      alternateHref="/register"
      alternateLabel="Create one"
      alternateText="Need a ScreenLedger account?"
      description="Sign in to the Phase 1 workspace to access your protected routes and user profile tools."
      eyebrow="Welcome Back"
      title="Login to your account"
    >
      <form className="space-y-5" onSubmit={onSubmit}>
        <FormField error={errors.email?.message} htmlFor="email" label="Email">
          <Input
            autoComplete="email"
            id="email"
            placeholder="you@screenledger.com"
            type="email"
            {...register("email")}
          />
        </FormField>

        <FormField error={errors.password?.message} htmlFor="password" label="Password">
          <Input
            autoComplete="current-password"
            id="password"
            placeholder="Enter your password"
            type="password"
            {...register("password")}
          />
        </FormField>

        {mutation.isError ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {getApiErrorMessage(mutation.error)}
          </p>
        ) : null}

        <Button className="w-full" disabled={mutation.isPending} type="submit">
          {mutation.isPending ? "Signing in..." : "Sign in"}
        </Button>

        <p className="text-center text-sm text-slate-500">
          New to the platform?{" "}
          <Link
            className="font-semibold text-slate-950 underline decoration-amber-400 underline-offset-4"
            to="/register"
          >
            Register here
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
