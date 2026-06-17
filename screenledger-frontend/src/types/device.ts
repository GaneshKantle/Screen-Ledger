export type DeviceType = "MOBILE" | "LAPTOP" | "TABLET" | "DESKTOP" | "OTHER";

export interface Device {
  id: string;
  deviceName: string;
  deviceType: DeviceType;
  createdAt: string;
  updatedAt: string;
}

