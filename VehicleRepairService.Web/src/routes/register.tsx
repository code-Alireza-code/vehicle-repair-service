import { createFileRoute, Link } from "@tanstack/react-router";

import { GuestRoute } from "@/features/auth/components/GuestRoute";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { AuthLayout } from "@/layouts/AuthLayout";

export const Route = createFileRoute("/register")({
  component: RegisterRoute,
});

function RegisterRoute() {
  return (
    <GuestRoute>
      <AuthLayout>
        <div className="mb-6 space-y-1">
          <h2 className="text-xl font-semibold">ایجاد حساب کاربری</h2>

          <p className="text-sm text-muted-foreground">
            برای استفاده از سامانه، حساب کاربری خود را ایجاد کنید.
          </p>
        </div>

        <RegisterForm />

        <div className="mt-6 border-t border-border pt-5 text-center text-sm">
          <span className="text-muted-foreground">
            قبلاً حساب کاربری دارید؟
          </span>{" "}
          <Link
            to="/login"
            className="font-medium text-primary hover:underline"
          >
            ورود به حساب
          </Link>
        </div>
      </AuthLayout>
    </GuestRoute>
  );
}
