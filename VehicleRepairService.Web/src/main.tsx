import { createRoot } from "react-dom/client";
import { DirectionProvider } from "@/components/ui/direction";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router.tsx";
import "./index.css";
import { QueryProvider } from "./providers/QueryProvider.tsx";
import { AuthProvider } from "./providers/AuthProvider.tsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
  <QueryProvider>
    <AuthProvider>
      <DirectionProvider direction="rtl">
        <RouterProvider router={router} />
        <Toaster
          toastOptions={{
            className: "var(--font-sans)",
          }}
        />
      </DirectionProvider>
    </AuthProvider>
  </QueryProvider>,
);
