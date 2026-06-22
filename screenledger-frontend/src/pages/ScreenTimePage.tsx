import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { getDevices } from "../features/devices/api";
import { formatDeviceType } from "../features/devices/constants";
import {
  createScreenTimeEntry,
  deleteScreenTimeEntry,
  getScreenTimeHistory,
  updateScreenTimeEntry,
} from "../features/screen-time/api";
import { DeleteScreenTimeEntryDialog } from "../features/screen-time/components/DeleteScreenTimeEntryDialog";
import { EditScreenTimeEntryModal } from "../features/screen-time/components/EditScreenTimeEntryModal";
import { ScreenTimeFormFields } from "../features/screen-time/components/ScreenTimeFormFields";
import {
  type ScreenTimeEntryFormValues,
  screenTimeEntryFormSchema,
} from "../features/screen-time/schemas";
import {
  formatScreenTimeDate,
  formatScreenTimeDuration,
  getTodayDateInputValue,
} from "../features/screen-time/utils";
import { getApiErrorMessage } from "../lib/api-error";
import { queryClient } from "../lib/query-client";
import type { ScreenTimeEntry } from "../types/screen-time";

export function ScreenTimePage() {
  const [editingEntry, setEditingEntry] = useState<ScreenTimeEntry | null>(null);
  const [entryPendingDelete, setEntryPendingDelete] = useState<ScreenTimeEntry | null>(null);
  const devicesQuery = useQuery({
    queryKey: ["devices"],
    queryFn: getDevices,
  });
  const historyQuery = useQuery({
    queryKey: ["screen-time-history"],
    queryFn: getScreenTimeHistory,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ScreenTimeEntryFormValues>({
    resolver: zodResolver(screenTimeEntryFormSchema),
    defaultValues: {
      date: getTodayDateInputValue(),
      deviceId: "",
      hours: 0,
      minutes: 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: createScreenTimeEntry,
    onSuccess: async () => {
      reset({
        date: getTodayDateInputValue(),
        deviceId: "",
        hours: 0,
        minutes: 0,
      });
      await queryClient.invalidateQueries({ queryKey: ["screen-time-history"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ entryId, values }: { entryId: string; values: ScreenTimeEntryFormValues }) =>
      updateScreenTimeEntry(entryId, values),
    onSuccess: async () => {
      setEditingEntry(null);
      await queryClient.invalidateQueries({ queryKey: ["screen-time-history"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteScreenTimeEntry,
    onSuccess: async () => {
      setEntryPendingDelete(null);
      await queryClient.invalidateQueries({ queryKey: ["screen-time-history"] });
    },
  });

  const todayTotalLabel = useMemo(() => {
    const todayKey = getTodayDateInputValue();
    const todayGroup = historyQuery.data?.find((group) => group.date === todayKey);
    return todayGroup ? formatScreenTimeDuration(todayGroup.totalMinutes) : "0h 0m";
  }, [historyQuery.data]);

  const totalHistoryDays = historyQuery.data?.length ?? 0;
  const devices = devicesQuery.data ?? [];
  const hasDevices = devices.length > 0;
  const onCreateSubmit = handleSubmit((values) => createMutation.mutate(values));

  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="space-y-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
                Add Screen Time
              </p>
              <h2 className="mt-2 font-display text-2xl text-slate-950">
                Log a device usage entry
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Entries default to today, store total minutes internally, and stay unique per
                device and date.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Today total</p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">{todayTotalLabel}</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Tracked days</p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">{totalHistoryDays}</p>
              </div>
            </div>
          </div>

          {devicesQuery.isLoading ? (
            <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
              Loading devices for entry creation...
            </div>
          ) : hasDevices ? (
            <form className="space-y-5" onSubmit={onCreateSubmit}>
              <ScreenTimeFormFields devices={devices} errors={errors} register={register} />

              {createMutation.isError ? (
                <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {getApiErrorMessage(createMutation.error)}
                </p>
              ) : null}

              {createMutation.isSuccess ? (
                <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Screen time entry created successfully.
                </p>
              ) : null}

              <div className="flex flex-wrap gap-3">
                <Button disabled={!isDirty || createMutation.isPending} type="submit">
                  {createMutation.isPending ? "Saving entry..." : "Add entry"}
                </Button>
                <Button
                  disabled={createMutation.isPending}
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    reset({
                      date: getTodayDateInputValue(),
                      deviceId: "",
                      hours: 0,
                      minutes: 0,
                    })
                  }
                >
                  Reset
                </Button>
              </div>
            </form>
          ) : (
            <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Device required
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">
                Add a device before tracking time
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Screen time entries must be attached to an existing user-owned device.
              </p>
              <Link
                className="mt-5 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-glow"
                to="/app/devices"
              >
                Open device management
              </Link>
            </div>
          )}
        </Card>

        <Card className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
                Entry History
              </p>
              <h2 className="mt-2 font-display text-2xl text-slate-950">Daily screen time totals</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Review each day’s combined total across all tracked devices.
              </p>
            </div>
            <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
              {historyQuery.isLoading ? "Loading..." : `${totalHistoryDays} day${totalHistoryDays === 1 ? "" : "s"}`}
            </div>
          </div>

          {historyQuery.isLoading ? (
            <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-8 text-sm text-slate-600">
              Loading screen time history...
            </div>
          ) : historyQuery.isError ? (
            <div className="rounded-[28px] border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
              {getApiErrorMessage(historyQuery.error)}
            </div>
          ) : historyQuery.data && historyQuery.data.length > 0 ? (
            <div className="space-y-6">
              {historyQuery.data.map((day) => (
                <section className="space-y-4" key={day.date}>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Tracked day</p>
                      <h3 className="mt-2 text-lg font-semibold text-slate-950">
                        {formatScreenTimeDate(day.date)}
                      </h3>
                    </div>
                    <div className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800">
                      Total {formatScreenTimeDuration(day.totalMinutes)}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {day.entries.map((entry) => (
                      <article
                        className="rounded-[24px] border border-slate-200 bg-white p-5"
                        key={entry.id}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-3">
                            <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                              {formatDeviceType(entry.deviceType)}
                            </span>
                            <div>
                              <h4 className="text-lg font-semibold text-slate-950">{entry.deviceName}</h4>
                              <p className="mt-1 text-sm text-slate-600">
                                Logged for {formatScreenTimeDuration(entry.totalMinutes)}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="ghost" onClick={() => setEditingEntry(entry)}>
                              Edit
                            </Button>
                            <Button variant="secondary" onClick={() => setEntryPendingDelete(entry)}>
                              Delete
                            </Button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                No history yet
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">
                Start with today’s first entry
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
                Once you add entries like iPhone 3h 20m or Laptop 4h 15m, this view will group them
                by date and compute the daily total automatically.
              </p>
            </div>
          )}
        </Card>
      </div>

      <EditScreenTimeEntryModal
        devices={devices}
        entry={editingEntry}
        error={updateMutation.error}
        isSaving={updateMutation.isPending}
        onClose={() => {
          if (!updateMutation.isPending) {
            setEditingEntry(null);
          }
        }}
        onSubmit={(entryId, values) => updateMutation.mutate({ entryId, values })}
      />

      <DeleteScreenTimeEntryDialog
        entry={entryPendingDelete}
        error={deleteMutation.error}
        isDeleting={deleteMutation.isPending}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setEntryPendingDelete(null);
          }
        }}
        onConfirm={(entryId) => deleteMutation.mutate(entryId)}
      />
    </>
  );
}

