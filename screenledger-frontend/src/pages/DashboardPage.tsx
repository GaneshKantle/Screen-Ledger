import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "../components/ui/Card";
import { useAuth } from "../features/auth/auth-context";
import { getDevices } from "../features/devices/api";
import { getScreenTimeHistory } from "../features/screen-time/api";
import { formatScreenTimeDuration, getTodayDateInputValue } from "../features/screen-time/utils";
import { getCurrentUser } from "../features/user/api";

export function DashboardPage() {
  const { updateUser, user } = useAuth();
  const currentUserQuery = useQuery({
    queryKey: ["current-user"],
    queryFn: getCurrentUser,
  });
  const devicesQuery = useQuery({
    queryKey: ["devices"],
    queryFn: getDevices,
  });
  const screenTimeHistoryQuery = useQuery({
    queryKey: ["screen-time-history"],
    queryFn: getScreenTimeHistory,
  });

  useEffect(() => {
    if (currentUserQuery.data) {
      updateUser(currentUserQuery.data);
    }
  }, [currentUserQuery.data, updateUser]);

  const resolvedUser = currentUserQuery.data ?? user;
  const todayKey = getTodayDateInputValue();
  const todayScreenTime = screenTimeHistoryQuery.data?.find((day) => day.date === todayKey);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
              Workspace Overview
            </p>
            <h2 className="mt-2 font-display text-2xl text-slate-950">
              {currentUserQuery.isLoading
                ? "Loading your account..."
                : `Welcome back, ${resolvedUser?.firstName ?? "there"}.`}
            </h2>
          </div>
          <div className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            Protected route active
          </div>
        </div>

        <p className="max-w-2xl text-sm leading-7 text-slate-600">
          This dashboard now confirms the authenticated client session, the protected React Router
          surface, the user profile fetch, the device inventory workspace, and the new screen time
          tracking flow powered by React Query.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              label: "Authentication",
              value: "JWT bearer token",
              detail: "Stored in local session state and attached to API calls.",
            },
            {
              label: "Device inventory",
              value: devicesQuery.isLoading ? "Loading..." : `${devicesQuery.data?.length ?? 0} active`,
              detail: "Each authenticated user only sees and manages their own devices.",
            },
            {
              label: "Today screen time",
              value: todayScreenTime
                ? formatScreenTimeDuration(todayScreenTime.totalMinutes)
                : screenTimeHistoryQuery.isLoading
                  ? "Loading..."
                  : "0h 0m",
              detail: "Daily totals are grouped automatically across all tracked devices.",
            },
          ].map((item) => (
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5" key={item.label}>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
              <p className="mt-3 text-lg font-semibold text-slate-950">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
            Account Snapshot
          </p>
          <h3 className="mt-2 font-display text-xl text-slate-950">Current user profile</h3>
        </div>

        {currentUserQuery.isLoading ? (
          <p className="text-sm text-slate-600">Fetching your account details...</p>
        ) : (
          <dl className="space-y-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Full name</dt>
              <dd className="mt-1 font-semibold text-slate-950">{resolvedUser?.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Email</dt>
              <dd className="mt-1 text-sm text-slate-700">{resolvedUser?.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Role</dt>
              <dd className="mt-1 text-sm text-slate-700">{resolvedUser?.role}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">Status</dt>
              <dd className="mt-1 text-sm text-slate-700">
                {resolvedUser?.active ? "Active" : "Inactive"}
              </dd>
            </div>
          </dl>
        )}
      </Card>
    </div>
  );
}
