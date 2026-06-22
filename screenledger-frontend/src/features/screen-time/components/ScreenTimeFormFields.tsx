import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormField } from "../../../components/ui/FormField";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import type { Device } from "../../../types/device";
import { formatDeviceType } from "../../devices/constants";
import type { ScreenTimeEntryFormValues } from "../schemas";

interface ScreenTimeFormFieldsProps {
  devices: Device[];
  errors: FieldErrors<ScreenTimeEntryFormValues>;
  register: UseFormRegister<ScreenTimeEntryFormValues>;
}

export function ScreenTimeFormFields({
  devices,
  errors,
  register,
}: ScreenTimeFormFieldsProps) {
  return (
    <>
      <FormField error={errors.date?.message} htmlFor="date" label="Date">
        <Input id="date" type="date" {...register("date")} />
      </FormField>

      <FormField error={errors.deviceId?.message} htmlFor="deviceId" label="Device">
        <Select id="deviceId" {...register("deviceId")}>
          <option value="">Select a device</option>
          {devices.map((device) => (
            <option key={device.id} value={device.id}>
              {device.deviceName} ({formatDeviceType(device.deviceType)})
            </option>
          ))}
        </Select>
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField error={errors.hours?.message} htmlFor="hours" label="Hours">
          <Input
            id="hours"
            max={23}
            min={0}
            type="number"
            {...register("hours", { valueAsNumber: true })}
          />
        </FormField>

        <FormField error={errors.minutes?.message} htmlFor="minutes" label="Minutes">
          <Input
            id="minutes"
            max={59}
            min={0}
            type="number"
            {...register("minutes", { valueAsNumber: true })}
          />
        </FormField>
      </div>
    </>
  );
}

