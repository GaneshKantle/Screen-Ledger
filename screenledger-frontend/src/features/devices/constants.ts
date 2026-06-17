import type { DeviceType } from "../../types/device";

export interface DeviceTypeOption {
  label: string;
  value: DeviceType;
  description: string;
}

export const DEVICE_TYPE_OPTIONS: DeviceTypeOption[] = [
  {
    value: "MOBILE",
    label: "Mobile",
    description: "Phones and compact handheld devices.",
  },
  {
    value: "LAPTOP",
    label: "Laptop",
    description: "Portable workstations and notebooks.",
  },
  {
    value: "TABLET",
    label: "Tablet",
    description: "Touch-first slate devices and hybrids.",
  },
  {
    value: "DESKTOP",
    label: "Desktop",
    description: "Fixed workstations and tower setups.",
  },
  {
    value: "OTHER",
    label: "Other",
    description: "Anything that does not fit the standard buckets.",
  },
];

export function formatDeviceType(deviceType: DeviceType) {
  return DEVICE_TYPE_OPTIONS.find((option) => option.value === deviceType)?.label ?? deviceType;
}

