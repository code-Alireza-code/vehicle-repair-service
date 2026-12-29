import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/PageHeader";

import { useVehicleModels } from "../hooks/useVehicleModels";
import type { VehicleModel } from "../types/vehicleModel.types";
import { CreateVehicleModelDialog } from "./CreateVehicleModelDialog";
import { EditVehicleModelDialog } from "./EditVehicleModelDialog";

export default function AdminVehicleModels() {
  const {
    data: vehicleModels,
    isLoading,
    isError,
    refetch,
  } = useVehicleModels();

  const [selectedModel, setSelectedModel] = useState<VehicleModel | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="مدیریت مدل‌های خودرو"
        description="مدل‌های خودرو را ایجاد، ویرایش و مدیریت کنید."
        action={
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="size-4" />
            افزودن مدل خودرو
          </Button>
        }
      />

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          در حال دریافت مدل‌های خودرو...
        </p>
      )}

      {isError && (
        <div className="space-y-3">
          <p className="text-sm text-destructive">
            دریافت مدل‌های خودرو با خطا مواجه شد.
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            تلاش مجدد
          </Button>
        </div>
      )}

      {!isLoading && !isError && vehicleModels?.length === 0 && (
        <p className="text-sm text-muted-foreground">هنوز مدلی ثبت نشده است.</p>
      )}

      {!isLoading && !isError && vehicleModels && vehicleModels.length > 0 && (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b bg-muted px-4 py-3 text-sm font-medium">
            <span>نام مدل</span>
            <span>وضعیت</span>
            <span>عملیات</span>
          </div>

          {vehicleModels.map((model) => (
            <div
              key={model.id}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b p-4 last:border-b-0"
            >
              <span className="font-medium">{model.name}</span>

              <Badge variant={model.isActive ? "default" : "secondary"}>
                {model.isActive ? "فعال" : "غیرفعال"}
              </Badge>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedModel(model)}
              >
                ویرایش
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Dialogs will be added in the next step. */}
      <CreateVehicleModelDialog
        open={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
      />

      <EditVehicleModelDialog
        vehicleModel={selectedModel}
        onClose={() => setSelectedModel(null)}
      />
    </div>
  );
}
