import { useMemo } from "react";
import { Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

import { useServices } from "../hooks/useServices";
import { ServiceCard } from "./ServiceCard";
import type { Service } from "../types/service.types";
import { useNavigate } from "@tanstack/react-router";

export default function CustomerServices() {
  const { data: services, isLoading, isError, refetch } = useServices();
  const navigate = useNavigate();

  const sortedServices = useMemo(
    () =>
      [...(services ?? [])].sort(
        (a, b) => Number(b.isActive) - Number(a.isActive),
      ),
    [services],
  );

  function handleBook(service: Service) {
    void navigate({
      to: "/customer/appointments/new",
      search: {
        serviceId: service.id,
      },
    });
  }

  return (
    <>
      <PageHeader
        title="خدمات تعمیر خودرو"
        description="خدمات قابل ارائه و هزینه هر یک را مشاهده کنید."
      />

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-xl border bg-muted/50"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl border bg-card p-8 text-center">
          <p className="mb-4 text-sm text-destructive">
            دریافت خدمات با خطا مواجه شد.
          </p>

          <Button variant="outline" onClick={() => refetch()}>
            تلاش مجدد
          </Button>
        </div>
      )}

      {!isLoading && !isError && sortedServices.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card px-6 py-12 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Wrench className="size-7" />
          </div>

          <h2 className="mb-2 text-lg font-semibold">
            هنوز خدمتی ثبت نشده است
          </h2>

          <p className="max-w-sm text-sm text-muted-foreground">
            در حال حاضر خدماتی برای نمایش وجود ندارد.
          </p>
        </div>
      )}

      {!isLoading && !isError && sortedServices.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={handleBook}
            />
          ))}
        </div>
      )}
    </>
  );
}
