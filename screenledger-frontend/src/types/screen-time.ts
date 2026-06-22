import type { DeviceType } from "./device";

export interface ScreenTimeEntry {
  id: string;
  date: string;
  totalMinutes: number;
  hours: number;
  minutes: number;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  createdAt: string;
  updatedAt: string;
}

export interface DailyScreenTimeHistory {
  date: string;
  totalMinutes: number;
  hours: number;
  minutes: number;
  entries: ScreenTimeEntry[];
}

