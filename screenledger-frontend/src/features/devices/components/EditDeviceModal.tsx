import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { getApiErrorMessage } from "../../../lib/api-error";
import type { Device } from "../../../types/device";
import { DeviceFormFields } from "./DeviceFormFields";
import { type DeviceFormValues, deviceFormSchema } from "../schemas";

interface EditDeviceModalProps {
  device: Device | null;
  isSaving: boolean;
  error: unknown;
  onClose: () => void;
  onSubmit: (deviceId: string, values: DeviceFormValues) => void;
}

export function EditDeviceModal({
  device,
  isSaving,
  error,
  onClose,
  onSubmit,
}: EditDeviceModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<DeviceFormValues>({
    resolver: zodResolver(deviceFormSchema),
    defaultValues: {
      deviceName: "",
      deviceType: "LAPTOP",
    },
  });

  useEffect(() => {
    if (device) {
      reset({
        deviceName: device.deviceName,
        deviceType: device.deviceType,
      });
    }
  }, [device, reset]);

  if (!device) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4 py-6 backdrop-blur-sm">
      <Card
        aria-labelledby="edit-device-title"
        className="w-full max-w-2xl border-white bg-white p-8"
        role="dialog"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
              Device Editor
            </p>
            <h2 className="mt-2 font-display text-2xl text-slate-950" id="edit-device-title">
              Edit device details
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Update the device name or classification for this authenticated workspace record.
            </p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>

        <form
          className="mt-8 space-y-5"
          onSubmit={handleSubmit((values) => onSubmit(device.id, values))}
        >
          <DeviceFormFields errors={errors} register={register} />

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

