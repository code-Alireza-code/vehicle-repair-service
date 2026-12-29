import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type CustomerSummaryCardProps = {
  title: string;
  value?: number;
  isLoading: boolean;
  isError: boolean;
  icon: ReactNode;
  href: "/customer/vehicles" | "/customer/appointments";
};

export function CustomerSummaryCard({
  title,
  value,
  isLoading,
  isError,
  icon,
  href,
}: CustomerSummaryCardProps) {
  return (
    <Link
      to={href}
      className="rounded-xl border bg-card p-5 transition-colors hover:bg-accent/50"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {title}
        </span>

        <div className="rounded-lg bg-primary/10 p-2 text-primary">{icon}</div>
      </div>

      <div className="mt-4 text-3xl font-bold tabular-nums">
        {isLoading ? (
          <div className="h-9 w-16 animate-pulse rounded bg-muted" />
        ) : isError ? (
          <span className="text-sm text-destructive">
            خطا در دریافت اطلاعات
          </span>
        ) : (
          value
        )}
      </div>
    </Link>
  );
}
