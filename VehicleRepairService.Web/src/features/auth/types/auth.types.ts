export type UserRole = "Customer" | "Admin";

export type AuthUser = {
  id: string;
  username: string;
  role: UserRole;
};

export type AuthResponse = {
  accessToken: string;
  user: AuthUser;
};
