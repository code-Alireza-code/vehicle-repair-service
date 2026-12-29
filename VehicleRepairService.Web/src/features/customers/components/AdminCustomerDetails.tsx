import { Link } from "@tanstack/react-router";
import { ArrowRight, CarFront, CalendarDays, UserRound } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { useAdminCustomer } from "../hooks/useAdminCustomer";
import { useAdminCustomerAppointments } from "../hooks/useAdminCustomerAppointments";
import { AdminAppointmentCard } from "@/features/appointments/components/AdminAppointmentCard";
import { formatPersianNumber } from "@/lib/formatters";

type AdminCustomerDetailsProps = {
  customerId: string;
};

export default function AdminCustomerDetails({
  customerId,
}: AdminCustomerDetailsProps) {
  const customerQuery = useAdminCustomer(customerId);
  const appointmentsQuery = useAdminCustomerAppointments(customerId);

  const isLoading = customerQuery.isLoading || appointmentsQuery.isLoading;
  const isError = customerQuery.isError || appointmentsQuery.isError;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="h-36 animate-pulse rounded-xl bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (isError || !customerQuery.data || !appointmentsQuery.data) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <p className="text-sm text-destructive">
            دریافت اطلاعات مشتری با خطا مواجه شد.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              void customerQuery.refetch();
              void appointmentsQuery.refetch();
            }}
          >
            تلاش مجدد
          </Button>
        </CardContent>
      </Card>
    );
  }

  const customer = customerQuery.data;
  const appointments = [...appointmentsQuery.data].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="جزئیات مشتری"
        description={`اطلاعات و سوابق نوبت‌های ${customer.username}`}
        action={
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link to="/admin/customers" />}
          >
            <ArrowRight className="size-4" />
            بازگشت به مشتریان
          </Button>
        }
      />

      <Card>
        <CardContent className="grid gap-5 p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <UserRound className="size-5 text-muted-foreground" />
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">نام کاربری</p>
              <p className="truncate font-semibold">{customer.username}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CarFront className="size-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">تعداد خودروها</p>
              <p className="font-semibold tabular-nums">
                {formatPersianNumber(customer.vehicleCount)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays className="size-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">تعداد نوبت‌ها</p>
              <p className="font-semibold tabular-nums">
                {formatPersianNumber(customer.appointmentCount)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">سوابق نوبت‌ها</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            تمام نوبت‌های ثبت‌شده توسط این مشتری
          </p>
        </div>

        {appointments.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              این مشتری هنوز نوبتی ثبت نکرده است.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {appointments.map((appointment) => (
              <AdminAppointmentCard
                key={appointment.id}
                appointment={appointment}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
