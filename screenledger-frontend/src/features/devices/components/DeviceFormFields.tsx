import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormField } from "../../../components/ui/FormField";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { DEVICE_TYPE_OPTIONS } from "../constants";
import type { DeviceFormValues } from "../schemas";

interface DeviceFormFieldsProps {
  register: UseFormRegister<DeviceFormValues>;
  errors: FieldErrors<DeviceFormValues>;
}

export function DeviceFormFields({ register, errors }: DeviceFormFieldsProps) {
  return (
    <>
      <FormField error={errors.deviceName?.message} htmlFor="deviceName" label="Device name">
        <Input id="deviceName" placeholder="e.g. Marketing MacBook Pro" {...register("deviceName")} />
      </FormField>

      <FormField error={errors.deviceType?.message} htmlFor="deviceType" label="Device type">
        <Select id="deviceType" {...register("deviceType")}>
          <option value="">Select a device type</option>
          {DEVICE_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FormField>
    </>
  );
}

