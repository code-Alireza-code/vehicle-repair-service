import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";

import { useAdminAppointments } from "@/features/appointments/hooks/useAdminAppointments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPersianCurrency } from "@/lib/formatters";

const statusLabels = {
  Pending: "در انتظار تأیید",
  Confirmed: "تأیید شده",
  Completed: "تکمیل شده",
  Cancelled: "لغو شده",
};

const statusStyles = {
  Pending: "bg-amber-100 text-amber-800 hover:bg-amber-100",
  Confirmed: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  Completed: "bg-green-100 text-green-800 hover:bg-green-100",
  Cancelled: "bg-red-100 text-red-800 hover:bg-red-100",
};

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function AdminRecentAppointments() {
  const {
    data: appointments = [],
    isLoading,
    isError,
    refetch,
  } = useAdminAppointments();

  const recentAppointments = [...appointments]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle>آخرین نوبت‌ها</CardTitle>

        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link to="/admin/appointments" />}
        >
          مشاهده همه
        </Button>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="space-y-2 border-b pb-4 last:border-0"
              >
                <div className="h-4 w-32 animate-pulse rounded bg-muted" />
                <div className="h-3 w-48 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="space-y-3 py-6 text-center">
            <p className="text-sm text-destructive">
              دریافت نوبت‌ها با خطا مواجه شد.
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              تلاش مجدد
            </Button>
          </div>
        ) : recentAppointments.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            هنوز نوبتی ثبت نشده است.
          </p>
        ) : (
          <div className="space-y-4">
            {recentAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex flex-col gap-3 border-b pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-medium">{appointment.customerUsername}</p>

                  <p className="text-sm text-muted-foreground">
                    {appointment.vehicleModelName} {appointment.vehicleYear}
                    {" · "}
                    {appointment.serviceName}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays className="size-3.5" />
                    <span>
                      {dateFormatter.format(
                        new Date(appointment.appointmentDateTime),
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <Badge className={statusStyles[appointment.status]}>
                    {statusLabels[appointment.status]}
                  </Badge>

                  <span className="text-sm font-medium tabular-nums">
                    {formatPersianCurrency(appointment.price)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
