import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { VehicleForm } from "./VehicleForm";
import { useUpdateVehicle } from "../hooks/useUpdateVehicle";
import type { Vehicle } from "../types/vehicle.types";
import type { VehicleFormValues } from "../schemas/vehicle.schema";

type EditVehicleDialogProps = {
  vehicle: Vehicle | null;
  onClose: () => void;
};

export function EditVehicleDialog({
  vehicle,
  onClose,
}: EditVehicleDialogProps) {
  const updateVehicle = useUpdateVehicle();

  const [initialValues, setInitialValues] = useState<
    VehicleFormValues | undefined
  >();

  useEffect(() => {
    if (!vehicle) {
      setInitialValues(undefined);
      return;
    }

    setInitialValues({
      vehicleModelId: vehicle.vehicleModelId,
      year: vehicle.year,
      licensePlateFirstPart: vehicle.licensePlateFirstPart,
      licensePlateLetter: vehicle.licensePlateLetter,
      licensePlateSecondPart: vehicle.licensePlateSecondPart,
      licensePlateRegionCode: vehicle.licensePlateRegionCode,
    });
  }, [vehicle]);

  function handleSubmit(values: VehicleFormValues) {
    if (!vehicle) return;

    updateVehicle.mutate(
      { id: vehicle.id, request: values },
      {
        onSuccess: () => {
          toast.success("اطلاعات خودرو با موفقیت ویرایش شد.");
          onClose();
        },
        onError: () => {
          toast.error("ویرایش خودرو با خطا مواجه شد.");
        },
      },
    );
  }

  return (
    <Dialog
      open={vehicle !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>ویرایش خودرو</DialogTitle>
          <DialogDescription>
            اطلاعات خودروی خود را ویرایش کنید.
          </DialogDescription>
        </DialogHeader>

        {vehicle && initialValues && (
          <VehicleForm
            key={vehicle.id}
            initialValues={initialValues}
            onSubmit={handleSubmit}
            isSubmitting={updateVehicle.isPending}
            submitLabel="ذخیره تغییرات"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
