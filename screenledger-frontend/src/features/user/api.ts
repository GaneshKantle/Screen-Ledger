import { apiClient } from "../../api/client";
import type { UserProfile } from "../../types/user";

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
}

export async function getCurrentUser() {
  const { data } = await apiClient.get<UserProfile>("/users/me");
  return data;
}

export async function updateCurrentUser(payload: UpdateProfilePayload) {
  const { data } = await apiClient.put<UserProfile>("/users/me", payload);
  return data;
}

