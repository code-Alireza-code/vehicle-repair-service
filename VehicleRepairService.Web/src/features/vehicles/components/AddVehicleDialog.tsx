import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { VehicleForm } from "./VehicleForm";
import { useCreateVehicle } from "../hooks/useCreateVehicle";
import type { VehicleFormValues } from "../schemas/vehicle.schema";

type AddVehicleDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function AddVehicleDialog({ open, onClose }: AddVehicleDialogProps) {
  const createVehicle = useCreateVehicle();

  function handleSubmit(values: VehicleFormValues) {
    createVehicle.mutate(values, {
      onSuccess: () => {
        toast.success("خودرو با موفقیت اضافه شد.");
        onClose();
      },
      onError: () => {
        toast.error("افزودن خودرو با خطا مواجه شد.");
      },
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen && !createVehicle.isPending) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>افزودن خودرو</DialogTitle>
          <DialogDescription>
            اطلاعات خودروی خود را وارد کنید.
          </DialogDescription>
        </DialogHeader>

        <VehicleForm
          onSubmit={handleSubmit}
          isSubmitting={createVehicle.isPending}
          submitLabel="افزودن خودرو"
        />
      </DialogContent>
    </Dialog>
  );
}
