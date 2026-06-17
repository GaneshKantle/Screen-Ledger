import { apiClient } from "../../api/client";
import type { Device, DeviceType } from "../../types/device";

export interface DevicePayload {
  deviceName: string;
  deviceType: DeviceType;
}

export async function getDevices() {
  const { data } = await apiClient.get<Device[]>("/devices");
  return data;
}

export async function createDevice(payload: DevicePayload) {
  const { data } = await apiClient.post<Device>("/devices", payload);
  return data;
}

export async function updateDevice(deviceId: string, payload: DevicePayload) {
  const { data } = await apiClient.put<Device>(`/devices/${deviceId}`, payload);
  return data;
}

export async function deleteDevice(deviceId: string) {
  await apiClient.delete(`/devices/${deviceId}`);
}

