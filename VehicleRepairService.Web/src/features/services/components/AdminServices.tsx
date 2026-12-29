import { useState } from "react";
import { Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

import { useServices } from "../hooks/useServices";
import type { Service } from "../types/service.types";
import { CreateServiceDialog } from "./CreateServiceDialog";
import { EditServiceDialog } from "./EditServiceDialog";

const priceFormatter = new Intl.NumberFormat("fa-IR");

export default function AdminServices() {
  const { data: services, isLoading, isError, refetch } = useServices();

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="مدیریت خدمات"
        description="خدمات تعمیرگاه را ایجاد، ویرایش و مدیریت کنید."
        action={
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="size-4" />
            افزودن خدمت
          </Button>
        }
      />
      {isLoading && (
        <p className="text-sm text-muted-foreground">در حال دریافت خدمات...</p>
      )}
      {isError && (
        <div className="space-y-3">
          <p className="text-sm text-destructive">
            دریافت خدمات با خطا مواجه شد.
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            تلاش مجدد
          </Button>
        </div>
      )}
      {!isLoading && !isError && services?.length === 0 && (
        <p className="text-sm text-muted-foreground">
          هنوز خدمتی ثبت نشده است.
        </p>
      )}
      {!isLoading && !isError && services && services.length > 0 && (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b bg-muted px-4 py-3 text-sm font-medium">
            <span>خدمت</span>
            <span>قیمت</span>
            <span>وضعیت</span>
          </div>

          {services.map((service) => (
            <div
              key={service.id}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b p-4 last:border-b-0"
            >
              <div className="min-w-0">
                <p className="font-medium">{service.name}</p>
                {service.description && (
                  <p className="mt-1 truncate text-sm text-muted-foreground">
                    {service.description}
                  </p>
                )}
              </div>

              <span className="whitespace-nowrap text-sm">
                {priceFormatter.format(service.price)} تومان
              </span>

              <Badge variant={service.isActive ? "default" : "secondary"}>
                {service.isActive ? "فعال" : "غیرفعال"}
              </Badge>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedService(service)}
              >
                ویرایش
              </Button>
            </div>
          ))}
        </div>
      )}
      <CreateServiceDialog
        open={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
      />
      <EditServiceDialog
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
