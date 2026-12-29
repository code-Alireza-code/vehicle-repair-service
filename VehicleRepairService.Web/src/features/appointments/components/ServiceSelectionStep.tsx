import { Check, Wrench } from "lucide-react";
import { useServices } from "@/features/services/hooks/useServices";
import type { Service } from "@/features/services/types/service.types";

type ServiceSelectionStepProps = {
  selectedServiceId: number | null;
  onSelect: (service: Service) => void;
};

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function ServiceSelectionStep({
  selectedServiceId,
  onSelect,
}: ServiceSelectionStepProps) {
  const { data: services = [], isLoading, isError, refetch } = useServices();

  if (isLoading) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        در حال دریافت خدمات...
      </p>
    );
  }

  if (isError) {
    return (
      <div className="space-y-3 py-12 text-center">
        <p className="text-sm text-destructive">
          دریافت خدمات با خطا مواجه شد.
        </p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="text-sm font-medium text-primary hover:underline"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="rounded-xl border bg-card px-4 py-12 text-center">
        <Wrench className="mx-auto mb-3 size-8 text-muted-foreground" />
        <p className="font-medium">در حال حاضر خدمتی ثبت نشده است.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {services.map((service) => {
        const isSelected = selectedServiceId === service.id;
        const isDisabled = !service.isActive;

        return (
          <button
            key={service.id}
            type="button"
            disabled={isDisabled}
            onClick={() => onSelect(service)}
            aria-pressed={isSelected}
            className={`rounded-xl border p-4 text-right transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              isSelected
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "bg-card hover:border-primary/50 disabled:hover:border-border"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Wrench className="size-6 shrink-0 text-primary" />

                <div>
                  <p className="font-semibold">{service.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {service.description || "بدون توضیحات"}
                  </p>
                </div>
              </div>

              {isSelected && <Check className="size-5 shrink-0 text-primary" />}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-semibold">
                {priceFormatter.format(service.price)} تومان
              </span>

              {!service.isActive && (
                <span className="text-xs text-destructive">غیرفعال</span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
