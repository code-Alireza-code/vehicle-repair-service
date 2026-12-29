import { Navigate } from "@tanstack/react-router";
import { useAuth } from "@/providers/AuthProvider";

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return null;
  }

  if (user) {
    return <Navigate to="/" />;
  }

  return children;
}
