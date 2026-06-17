export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  role: "USER" | "ADMIN";
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

