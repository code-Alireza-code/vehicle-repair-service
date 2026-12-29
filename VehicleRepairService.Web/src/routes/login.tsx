import { createFileRoute, Link } from "@tanstack/react-router";
import { GuestRoute } from "@/features/auth/components/GuestRoute";
import { AuthLayout } from "@/layouts/AuthLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const Route = createFileRoute("/login")({
  component: LoginRoute,
});

function LoginRoute() {
  return (
    <GuestRoute>
      <AuthLayout>
        <div className="mb-6 space-y-1">
          <h2 className="text-xl font-semibold">ورود به حساب کاربری</h2>
          <p className="text-sm text-muted-foreground">
            برای ادامه، اطلاعات حساب خود را وارد کنید.
          </p>
        </div>

        <LoginForm />
        <div className="mt-6 border-t border-border pt-5 text-center text-sm">
          <span className="text-muted-foreground">حساب کاربری ندارید؟</span>{" "}
          <Link
            to="/register"
            className="font-medium text-primary hover:underline"
          >
            ثبت‌نام کنید
          </Link>
        </div>
      </AuthLayout>
    </GuestRoute>
  );
}
