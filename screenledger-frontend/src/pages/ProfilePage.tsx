import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { FormField } from "../components/ui/FormField";
import { Input } from "../components/ui/Input";
import { useAuth } from "../features/auth/auth-context";
import { getCurrentUser, updateCurrentUser } from "../features/user/api";
import { type UpdateProfileFormValues, updateProfileSchema } from "../features/user/schemas";
import { getApiErrorMessage } from "../lib/api-error";
import { queryClient } from "../lib/query-client";

export function ProfilePage() {
  const { updateUser } = useAuth();
  const currentUserQuery = useQuery({
    queryKey: ["current-user"],
    queryFn: getCurrentUser,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileFormValues>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
    },
  });

  useEffect(() => {
    if (currentUserQuery.data) {
      reset({
        firstName: currentUserQuery.data.firstName,
        lastName: currentUserQuery.data.lastName,
      });
      updateUser(currentUserQuery.data);
    }
  }, [currentUserQuery.data, reset, updateUser]);

  const mutation = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: (response) => {
      updateUser(response);
      queryClient.setQueryData(["current-user"], response);
      reset({
        firstName: response.firstName,
        lastName: response.lastName,
      });
    },
  });

  const onSubmit = handleSubmit((values) => mutation.mutate(values));

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
            Profile Summary
          </p>
          <h2 className="mt-2 font-display text-2xl text-slate-950">User identity details</h2>
        </div>

        {currentUserQuery.isLoading ? (
          <p className="text-sm text-slate-600">Loading profile...</p>
        ) : (
          <dl className="space-y-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Email</dt>
              <dd className="mt-1 font-semibold text-slate-950">{currentUserQuery.data?.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Role</dt>
              <dd className="mt-1 text-sm text-slate-700">{currentUserQuery.data?.role}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Created</dt>
              <dd className="mt-1 text-sm text-slate-700">
                {currentUserQuery.data
                  ? new Date(currentUserQuery.data.createdAt).toLocaleString()
                  : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Last updated</dt>
              <dd className="mt-1 text-sm text-slate-700">
                {currentUserQuery.data
                  ? new Date(currentUserQuery.data.updatedAt).toLocaleString()
                  : "-"}
              </dd>
            </div>
          </dl>
        )}
      </Card>

      <Card className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
            Update Profile
          </p>
          <h2 className="mt-2 font-display text-2xl text-slate-950">Edit your name</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This form updates the authenticated user record through the protected backend API.
          </p>
        </div>

        <form className="space-y-5" onSubmit={onSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField error={errors.firstName?.message} htmlFor="firstName" label="First name">
              <Input id="firstName" placeholder="First name" {...register("firstName")} />
            </FormField>

            <FormField error={errors.lastName?.message} htmlFor="lastName" label="Last name">
              <Input id="lastName" placeholder="Last name" {...register("lastName")} />
            </FormField>
          </div>

          {mutation.isError ? (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {getApiErrorMessage(mutation.error)}
            </p>
          ) : null}

          {mutation.isSuccess ? (
            <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              Profile updated successfully.
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <Button disabled={!isDirty || mutation.isPending} type="submit">
              {mutation.isPending ? "Saving..." : "Save changes"}
            </Button>
            <Button
              disabled={mutation.isPending}
              type="button"
              variant="secondary"
              onClick={() =>
                reset({
                  firstName: currentUserQuery.data?.firstName ?? "",
                  lastName: currentUserQuery.data?.lastName ?? "",
                })
              }
            >
              Reset
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

