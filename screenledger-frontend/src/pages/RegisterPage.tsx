import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/layout/AuthLayout";
import { Button } from "../components/ui/Button";
import { FormField } from "../components/ui/FormField";
import { Input } from "../components/ui/Input";
import { register as registerRequest } from "../features/auth/api";
import { useAuth } from "../features/auth/auth-context";
import { type RegisterFormValues, registerSchema } from "../features/auth/schemas";
import { getApiErrorMessage } from "../lib/api-error";

export function RegisterPage() {
  const { setSession } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: RegisterFormValues) =>
      registerRequest({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
      }),
    onSuccess: (response) => {
      setSession(response);
      navigate("/app", { replace: true });
    },
  });

  const onSubmit = handleSubmit((values) => mutation.mutate(values));

  return (
    <AuthLayout
      alternateHref="/login"
      alternateLabel="Login instead"
      alternateText="Already have a ScreenLedger account?"
      description="Create your account to unlock JWT-protected pages, profile management, and a stable API session."
      eyebrow="Phase 1 Access"
      title="Register a new account"
    >
      <form className="space-y-5" onSubmit={onSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField error={errors.firstName?.message} htmlFor="firstName" label="First name">
            <Input
              autoComplete="given-name"
              id="firstName"
              placeholder="Ava"
              {...register("firstName")}
            />
          </FormField>

          <FormField error={errors.lastName?.message} htmlFor="lastName" label="Last name">
            <Input
              autoComplete="family-name"
              id="lastName"
              placeholder="Morgan"
              {...register("lastName")}
            />
          </FormField>
        </div>

        <FormField error={errors.email?.message} htmlFor="email" label="Email">
          <Input
            autoComplete="email"
            id="email"
            placeholder="ava@screenledger.com"
            type="email"
            {...register("email")}
          />
        </FormField>

        <FormField error={errors.password?.message} htmlFor="password" label="Password">
          <Input
            autoComplete="new-password"
            id="password"
            placeholder="Create a strong password"
            type="password"
            {...register("password")}
          />
        </FormField>

        <FormField
          error={errors.confirmPassword?.message}
          htmlFor="confirmPassword"
          label="Confirm password"
        >
          <Input
            autoComplete="new-password"
            id="confirmPassword"
            placeholder="Repeat your password"
            type="password"
            {...register("confirmPassword")}
          />
        </FormField>

        {mutation.isError ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {getApiErrorMessage(mutation.error)}
          </p>
        ) : null}

        <Button className="w-full" disabled={mutation.isPending} type="submit">
          {mutation.isPending ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  );
}
