import { CalendarDays, CheckCircle2, Clock, Users } from "lucide-react";

import { useAdminCustomers } from "@/features/customers/hooks/useAdminCustomers";
import { useAdminAppointments } from "@/features/appointments/hooks/useAdminAppointments";

import { Card, CardContent } from "@/components/ui/card";
import { formatPersianNumber } from "@/lib/formatters";

export function AdminDashboardStats() {
  const customersQuery = useAdminCustomers();
  const appointmentsQuery = useAdminAppointments();

  const isLoading = customersQuery.isLoading || appointmentsQuery.isLoading;
  const isError = customersQuery.isError || appointmentsQuery.isError;

  const customers = customersQuery.data ?? [];
  const appointments = appointmentsQuery.data ?? [];

  const stats = [
    {
      title: "کل مشتریان",
      value: customers.length,
      icon: Users,
    },
    {
      title: "کل نوبت‌ها",
      value: appointments.length,
      icon: CalendarDays,
    },
    {
      title: "نوبت‌های در انتظار",
      value: appointments.filter((a) => a.status === "Pending").length,
      icon: Clock,
    },
    {
      title: "نوبت‌های تأییدشده",
      value: appointments.filter((a) => a.status === "Confirmed").length,
      icon: CheckCircle2,
    },
  ];

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-5">
              <div className="h-4 w-28 animate-pulse rounded bg-muted" />
              <div className="mt-4 h-8 w-16 animate-pulse rounded bg-muted" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
          <p className="text-sm text-destructive">
            دریافت آمار داشبورد با خطا مواجه شد.
          </p>
          <button
            type="button"
            className="text-sm font-medium text-primary underline"
            onClick={() => {
              void customersQuery.refetch();
              void appointmentsQuery.refetch();
            }}
          >
            تلاش مجدد
          </button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.title}>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="mt-2 text-2xl font-bold tabular-nums text-center">
                  {formatPersianNumber(stat.value)}
                </p>
              </div>

              <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
