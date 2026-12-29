import type { ReactNode } from "react";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            سامانه نوبت‌دهی تعمیر خودرو
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            مدیریت آسان خدمات و نوبت‌های تعمیر خودرو
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {children}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          تمامی حقوق محفوظ است.
        </p>
      </div>
    </main>
  );
}
