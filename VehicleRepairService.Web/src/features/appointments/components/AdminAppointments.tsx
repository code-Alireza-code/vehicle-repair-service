import { useMemo, useState } from "react";

import { PageHeader } from "@/components/shared/PageHeader";
import { useAdminAppointments } from "../hooks/useAdminAppointments";
import { AdminAppointmentCard } from "./AdminAppointmentCard";
import { formatPersianNumber } from "@/lib/formatters";

type StatusFilter = "All" | "Pending" | "Confirmed" | "Completed" | "Cancelled";

const filters: { label: string; value: StatusFilter }[] = [
  { label: "همه", value: "All" },
  { label: "در انتظار تأیید", value: "Pending" },
  { label: "تأیید شده", value: "Confirmed" },
  { label: "تکمیل شده", value: "Completed" },
  { label: "لغو شده", value: "Cancelled" },
];

export default function AdminAppointments() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const {
    data: appointments = [],
    isLoading,
    isError,
    refetch,
  } = useAdminAppointments();

  const filteredAppointments = useMemo(() => {
    return appointments
      .filter(
        (appointment) =>
          statusFilter === "All" || appointment.status === statusFilter,
      )
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }, [appointments, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="مدیریت نوبت‌ها"
        description="مشاهده و مدیریت نوبت‌های ثبت‌شده توسط مشتریان."
      />

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setStatusFilter(filter.value)}
            className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
              statusFilter === filter.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-40 animate-pulse rounded-xl bg-muted"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl border p-8 text-center">
          <p className="text-sm text-destructive">
            دریافت نوبت‌ها با خطا مواجه شد.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 text-sm font-medium text-primary underline"
          >
            تلاش مجدد
          </button>
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="rounded-xl border p-8 text-center text-sm text-muted-foreground">
          نوبتی با این وضعیت پیدا نشد.
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {formatPersianNumber(filteredAppointments.length)} نوبت
          </p>

          <div className="grid gap-4">
            {filteredAppointments.map((appointment) => (
              <AdminAppointmentCard
                key={appointment.id}
                appointment={appointment}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
