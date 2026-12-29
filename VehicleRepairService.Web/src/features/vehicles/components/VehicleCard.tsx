import { Pencil, Trash2, CarFront } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Vehicle } from "../types/vehicle.types";

type VehicleCardProps = {
  vehicle: Vehicle;
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (vehicle: Vehicle) => void;
};

export function VehicleCard({ vehicle, onEdit, onDelete }: VehicleCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <CarFront className="size-5" />
          </div>

          <div>
            <h3 className="font-semibold">{vehicle.vehicleModelName}</h3>
            <p className="text-sm text-muted-foreground">مدل {vehicle.year}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-muted/50 px-4 py-3 text-center">
        <p className="mb-2 text-xs text-muted-foreground">شماره پلاک</p>
        <div
          dir="ltr"
          className="flex items-center justify-center gap-2 font-semibold tracking-wider"
        >
          <span>{vehicle.licensePlateFirstPart}</span>
          <span>{vehicle.licensePlateLetter}</span>
          <span>{vehicle.licensePlateSecondPart}</span>
          <span className="border-l pl-2">
            {vehicle.licensePlateRegionCode}
          </span>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onEdit(vehicle)}
        >
          <Pencil className="size-4" />
          ویرایش
        </Button>

        <Button
          variant="outline"
          className="flex-1 text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() => onDelete(vehicle)}
        >
          <Trash2 className="size-4" />
          حذف
        </Button>
      </div>
    </div>
  );
}
