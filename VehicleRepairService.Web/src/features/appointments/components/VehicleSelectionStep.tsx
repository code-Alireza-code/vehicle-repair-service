import { CarFront, Check } from "lucide-react";
import { useVehicles } from "@/features/vehicles/hooks/useVehicles";
import type { Vehicle } from "@/features/vehicles/types/vehicle.types";

type VehicleSelectionStepProps = {
  selectedVehicleId: number | null;
  onSelect: (vehicle: Vehicle) => void;
};

export function VehicleSelectionStep({
  selectedVehicleId,
  onSelect,
}: VehicleSelectionStepProps) {
  const { data: vehicles = [], isLoading, isError, refetch } = useVehicles();

  if (isLoading) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        در حال دریافت خودروها...
      </p>
    );
  }

  if (isError) {
    return (
      <div className="space-y-3 py-12 text-center">
        <p className="text-sm text-destructive">
          دریافت خودروها با خطا مواجه شد.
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

  if (vehicles.length === 0) {
    return (
      <div className="rounded-xl border bg-card px-4 py-12 text-center">
        <CarFront className="mx-auto mb-3 size-8 text-muted-foreground" />
        <p className="font-medium">هنوز خودرویی ثبت نکرده‌اید.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          برای ثبت نوبت ابتدا باید خودروی خود را اضافه کنید.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {vehicles.map((vehicle) => {
        const isSelected = selectedVehicleId === vehicle.id;

        return (
          <button
            key={vehicle.id}
            type="button"
            onClick={() => onSelect(vehicle)}
            aria-pressed={isSelected}
            className={`rounded-xl border p-4 text-right transition-colors ${
              isSelected
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "bg-card hover:border-primary/50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <CarFront className="size-6 text-primary" />
                <div>
                  <p className="font-semibold">{vehicle.vehicleModelName}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    مدل {vehicle.year}
                  </p>
                </div>
              </div>

              {isSelected && <Check className="size-5 text-primary" />}
            </div>

            <p dir="ltr" className="mt-4 text-left font-medium tracking-wider">
              {vehicle.licensePlateFirstPart} {vehicle.licensePlateLetter}{" "}
              {vehicle.licensePlateSecondPart} {vehicle.licensePlateRegionCode}
            </p>
          </button>
        );
      })}
    </div>
  );
}
