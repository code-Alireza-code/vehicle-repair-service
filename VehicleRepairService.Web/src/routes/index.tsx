import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useAuth } from "@/providers/AuthProvider";

export const Route = createFileRoute("/")({
  component: IndexRoute,
});

function IndexRoute() {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return null;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role === "Admin") {
    return <Navigate to="/admin" />;
  }

  return <Navigate to="/customer" />;
}
