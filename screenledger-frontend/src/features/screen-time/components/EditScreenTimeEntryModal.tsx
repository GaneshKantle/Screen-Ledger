import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { getApiErrorMessage } from "../../../lib/api-error";
import type { Device } from "../../../types/device";
import type { ScreenTimeEntry } from "../../../types/screen-time";
import { ScreenTimeFormFields } from "./ScreenTimeFormFields";
import {
  type ScreenTimeEntryFormValues,
  screenTimeEntryFormSchema,
} from "../schemas";

interface EditScreenTimeEntryModalProps {
  devices: Device[];
  entry: ScreenTimeEntry | null;
  error: unknown;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (entryId: string, values: ScreenTimeEntryFormValues) => void;
}

export function EditScreenTimeEntryModal({
  devices,
  entry,
  error,
  isSaving,
  onClose,
  onSubmit,
}: EditScreenTimeEntryModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ScreenTimeEntryFormValues>({
    resolver: zodResolver(screenTimeEntryFormSchema),
    defaultValues: {
      date: "",
      deviceId: "",
      hours: 0,
      minutes: 0,
    },
  });

  useEffect(() => {
    if (entry) {
      reset({
        date: entry.date,
        deviceId: entry.deviceId,
        hours: entry.hours,
        minutes: entry.minutes,
      });
    }
  }, [entry, reset]);

  if (!entry) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4 py-6 backdrop-blur-sm">
      <Card
        aria-labelledby="edit-screen-time-title"
        className="w-full max-w-2xl border-white bg-white p-8"
        role="dialog"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
              Edit Entry
            </p>
            <h2
              className="mt-2 font-display text-2xl text-slate-950"
              id="edit-screen-time-title"
            >
              Update screen time entry
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Adjust the date, device, or duration while keeping the one-entry-per-device-per-day
              rule intact.
            </p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>

        <form
          className="mt-8 space-y-5"
          onSubmit={handleSubmit((values) => onSubmit(entry.id, values))}
        >
          <ScreenTimeFormFields devices={devices} errors={errors} register={register} />

          {error ? (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {getApiErrorMessage(error)}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <Button disabled={!isDirty || isSaving} type="submit">
              {isSaving ? "Saving..." : "Save updates"}
            </Button>
            <Button disabled={isSaving} type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

