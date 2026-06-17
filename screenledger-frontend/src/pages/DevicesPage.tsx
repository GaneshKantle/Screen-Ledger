import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { createDevice, deleteDevice, getDevices, updateDevice } from "../features/devices/api";
import { DeleteDeviceDialog } from "../features/devices/components/DeleteDeviceDialog";
import { DeviceCard } from "../features/devices/components/DeviceCard";
import { DeviceFormFields } from "../features/devices/components/DeviceFormFields";
import { EditDeviceModal } from "../features/devices/components/EditDeviceModal";
import { formatDeviceType } from "../features/devices/constants";
import { type DeviceFormValues, deviceFormSchema } from "../features/devices/schemas";
import { getApiErrorMessage } from "../lib/api-error";
import { queryClient } from "../lib/query-client";
import type { Device } from "../types/device";

export function DevicesPage() {
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);
  const [devicePendingDelete, setDevicePendingDelete] = useState<Device | null>(null);
  const devicesQuery = useQuery({
    queryKey: ["devices"],
    queryFn: getDevices,
  });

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

  const createMutation = useMutation({
    mutationFn: createDevice,
    onSuccess: async () => {
      reset({
        deviceName: "",
        deviceType: "LAPTOP",
      });
      await queryClient.invalidateQueries({ queryKey: ["devices"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ deviceId, values }: { deviceId: string; values: DeviceFormValues }) =>
      updateDevice(deviceId, values),
    onSuccess: async () => {
      setEditingDevice(null);
      await queryClient.invalidateQueries({ queryKey: ["devices"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDevice,
    onSuccess: async () => {
      setDevicePendingDelete(null);
      await queryClient.invalidateQueries({ queryKey: ["devices"] });
    },
  });

  const onCreateSubmit = handleSubmit((values) => createMutation.mutate(values));

  const deviceCountLabel = useMemo(() => {
    const count = devicesQuery.data?.length ?? 0;
    return `${count} ${count === 1 ? "device" : "devices"}`;
  }, [devicesQuery.data]);

  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
              Add Device
            </p>
            <h2 className="mt-2 font-display text-2xl text-slate-950">Create a new device record</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Register user-owned hardware so each authenticated workspace keeps a clean inventory
              baseline for the next phases.
            </p>
          </div>

          <form className="space-y-5" onSubmit={onCreateSubmit}>
            <DeviceFormFields errors={errors} register={register} />

            {createMutation.isError ? (
              <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {getApiErrorMessage(createMutation.error)}
              </p>
            ) : null}

            {createMutation.isSuccess ? (
              <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                Device created successfully.
              </p>
            ) : null}

            <div className="flex flex-wrap gap-3">
              <Button disabled={createMutation.isPending || !isDirty} type="submit">
                {createMutation.isPending ? "Adding device..." : "Add device"}
              </Button>
              <Button
                disabled={createMutation.isPending}
                type="button"
                variant="secondary"
                onClick={() =>
                  reset({
                    deviceName: "",
                    deviceType: "LAPTOP",
                  })
                }
              >
                Reset
              </Button>
            </div>
          </form>
        </Card>

        <Card className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
                Device Inventory
              </p>
              <h2 className="mt-2 font-display text-2xl text-slate-950">Your devices</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Every device listed here is scoped to the authenticated user only.
              </p>
            </div>
            <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
              {devicesQuery.isLoading ? "Loading..." : deviceCountLabel}
            </div>
          </div>

          {devicesQuery.isLoading ? (
            <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-8 text-sm text-slate-600">
              Loading your device list...
            </div>
          ) : devicesQuery.isError ? (
            <div className="rounded-[28px] border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
              {getApiErrorMessage(devicesQuery.error)}
            </div>
          ) : devicesQuery.data && devicesQuery.data.length > 0 ? (
            <div className="space-y-4">
              {devicesQuery.data.map((device) => (
                <DeviceCard
                  device={device}
                  key={device.id}
                  onDelete={setDevicePendingDelete}
                  onEdit={setEditingDevice}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Empty inventory
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">No devices yet</h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
                Add your first device to start tracking hardware by owner. You can classify it as{" "}
                {formatDeviceType("LAPTOP").toLowerCase()},{" "}
                {formatDeviceType("MOBILE").toLowerCase()}, or another supported type.
              </p>
            </div>
          )}
        </Card>
      </div>

      <EditDeviceModal
        device={editingDevice}
        error={updateMutation.error}
        isSaving={updateMutation.isPending}
        onClose={() => {
          if (!updateMutation.isPending) {
            setEditingDevice(null);
          }
        }}
        onSubmit={(deviceId, values) => updateMutation.mutate({ deviceId, values })}
      />

      <DeleteDeviceDialog
        device={devicePendingDelete}
        isDeleting={deleteMutation.isPending}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDevicePendingDelete(null);
          }
        }}
        onConfirm={(deviceId) => deleteMutation.mutate(deviceId)}
      />
    </>
  );
}

