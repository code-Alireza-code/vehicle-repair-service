import { GlobalErrorPage } from "@/components/GlobalErrorPage";
import { NotFoundPage } from "@/components/NotFoundPage";
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: NotFoundPage,
  errorComponent: ({ reset }) => <GlobalErrorPage reset={reset} />,
});
