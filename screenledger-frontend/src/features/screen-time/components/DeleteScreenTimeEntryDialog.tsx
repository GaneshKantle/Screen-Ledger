import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { getApiErrorMessage } from "../../../lib/api-error";
import type { ScreenTimeEntry } from "../../../types/screen-time";
import { formatScreenTimeDuration } from "../utils";

interface DeleteScreenTimeEntryDialogProps {
  entry: ScreenTimeEntry | null;
  error: unknown;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: (entryId: string) => void;
}

export function DeleteScreenTimeEntryDialog({
  entry,
  error,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteScreenTimeEntryDialogProps) {
  if (!entry) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4 py-6 backdrop-blur-sm">
      <Card
        aria-labelledby="delete-screen-time-title"
        className="w-full max-w-lg border-white bg-white p-8"
        role="dialog"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
          Delete Entry
        </p>
        <h2
          className="mt-2 font-display text-2xl text-slate-950"
          id="delete-screen-time-title"
        >
          Confirm deletion
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Delete the <span className="font-semibold text-slate-950">{entry.deviceName}</span> entry
          for <span className="font-semibold text-slate-950">{entry.date}</span> with{" "}
          <span className="font-semibold text-slate-950">
            {formatScreenTimeDuration(entry.totalMinutes)}
          </span>
          ?
        </p>

        {error ? (
          <p className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {getApiErrorMessage(error)}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <Button disabled={isDeleting} onClick={() => onConfirm(entry.id)}>
            {isDeleting ? "Deleting..." : "Yes, delete entry"}
          </Button>
          <Button disabled={isDeleting} variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
}

