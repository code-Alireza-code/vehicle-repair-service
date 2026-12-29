import { Link } from "@tanstack/react-router";
import { CarFront, CalendarDays, Users } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPersianNumber } from "@/lib/formatters";

import { useAdminCustomers } from "../hooks/useAdminCustomers";

export default function AdminCustomers() {
  const {
    data: customers = [],
    isLoading,
    isError,
    refetch,
  } = useAdminCustomers();

  return (
    <div className="space-y-6">
      <PageHeader
        title="مدیریت مشتریان"
        description="مشاهده فهرست مشتریان و اطلاعات آن‌ها."
      />

      {isLoading ? (
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-xl bg-muted"
            />
          ))}
        </div>
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
            <p className="text-sm text-destructive">
              دریافت فهرست مشتریان با خطا مواجه شد.
            </p>
            <Button variant="outline" onClick={() => void refetch()}>
              تلاش مجدد
            </Button>
          </CardContent>
        </Card>
      ) : customers.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            هنوز مشتری‌ای ثبت نشده است.
          </CardContent>
        </Card>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            تعداد مشتریان: {formatPersianNumber(customers.length)}
          </p>

          <div className="grid gap-4">
            {customers.map((customer) => (
              <Card key={customer.id}>
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Users className="size-5" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        {customer.username}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        شناسه: {customer.id}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <CarFront className="size-4" />
                      <span>
                        {formatPersianNumber(customer.vehicleCount)} خودرو
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <CalendarDays className="size-4" />
                      <span>
                        {formatPersianNumber(customer.appointmentCount)} نوبت
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={
                      <Link
                        to="/admin/customers/$customerId"
                        params={{ customerId: customer.id }}
                      />
                    }
                  >
                    مشاهده جزئیات
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
