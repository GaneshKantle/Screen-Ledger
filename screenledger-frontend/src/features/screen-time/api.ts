import { apiClient } from "../../api/client";
import type { DailyScreenTimeHistory, ScreenTimeEntry } from "../../types/screen-time";

export interface ScreenTimeEntryPayload {
  date: string;
  deviceId: string;
  hours: number;
  minutes: number;
}

export async function getScreenTimeHistory() {
  const { data } = await apiClient.get<DailyScreenTimeHistory[]>("/screen-time-entries/history");
  return data;
}

export async function createScreenTimeEntry(payload: ScreenTimeEntryPayload) {
  const { data } = await apiClient.post<ScreenTimeEntry>("/screen-time-entries", payload);
  return data;
}

export async function updateScreenTimeEntry(entryId: string, payload: ScreenTimeEntryPayload) {
  const { data } = await apiClient.put<ScreenTimeEntry>(`/screen-time-entries/${entryId}`, payload);
  return data;
}

export async function deleteScreenTimeEntry(entryId: string) {
  await apiClient.delete(`/screen-time-entries/${entryId}`);
}

