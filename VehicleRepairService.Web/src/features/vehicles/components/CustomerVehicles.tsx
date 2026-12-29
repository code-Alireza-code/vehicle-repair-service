import { useState } from "react";
import { CarFront, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

import { useVehicles } from "../hooks/useVehicles";
import { VehicleCard } from "./VehicleCard";
import { AddVehicleDialog } from "./AddVehicleDialog";
import { EditVehicleDialog } from "./EditVehicleDialog";
import { DeleteVehicleDialog } from "./DeleteVehicleDialog";

import type { Vehicle } from "../types/vehicle.types";

export default function CustomerVehicles() {
  const { data: vehicles, isLoading, isError, refetch } = useVehicles();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);

  return (
    <>
      <PageHeader
        title="خودروهای من"
        description="خودروهای ثبت‌شده در حساب کاربری خود را مدیریت کنید."
        action={
          <Button onClick={() => setIsAddOpen(true)}>
            <Plus className="size-4" />
            افزودن خودرو
          </Button>
        }
      />

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-xl border bg-muted/50"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl border bg-card p-8 text-center">
          <p className="mb-4 text-sm text-destructive">
            دریافت اطلاعات خودروها با خطا مواجه شد.
          </p>
          <Button variant="outline" onClick={() => refetch()}>
            تلاش مجدد
          </Button>
        </div>
      )}

      {!isLoading && !isError && vehicles?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card px-6 py-12 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CarFront className="size-7" />
          </div>

          <h2 className="mb-2 text-lg font-semibold">
            هنوز خودرویی ثبت نکرده‌اید
          </h2>

          <p className="mb-5 max-w-sm text-sm text-muted-foreground">
            برای ثبت نوبت تعمیر، ابتدا خودروی خود را به حساب کاربری اضافه کنید.
          </p>

          <Button onClick={() => setIsAddOpen(true)}>
            <Plus className="size-4" />
            افزودن اولین خودرو
          </Button>
        </div>
      )}

      {!isLoading && !isError && vehicles && vehicles.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onEdit={setSelectedVehicle}
              onDelete={setVehicleToDelete}
            />
          ))}
        </div>
      )}

      <AddVehicleDialog open={isAddOpen} onClose={() => setIsAddOpen(false)} />

      <EditVehicleDialog
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />

      <DeleteVehicleDialog
        vehicle={vehicleToDelete}
        onClose={() => setVehicleToDelete(null)}
      />
    </>
  );
}
