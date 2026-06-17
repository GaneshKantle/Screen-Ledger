import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import type { Device } from "../../../types/device";

interface DeleteDeviceDialogProps {
  device: Device | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: (deviceId: string) => void;
}

export function DeleteDeviceDialog({
  device,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteDeviceDialogProps) {
  if (!device) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4 py-6 backdrop-blur-sm">
      <Card
        aria-labelledby="delete-device-title"
        className="w-full max-w-lg border-white bg-white p-8"
        role="dialog"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
          Delete Device
        </p>
        <h2 className="mt-2 font-display text-2xl text-slate-950" id="delete-device-title">
          Confirm removal
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          You are about to delete <span className="font-semibold text-slate-950">{device.deviceName}</span>.
          This action cannot be undone.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button disabled={isDeleting} onClick={() => onConfirm(device.id)}>
            {isDeleting ? "Deleting..." : "Yes, delete device"}
          </Button>
          <Button disabled={isDeleting} variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
}

