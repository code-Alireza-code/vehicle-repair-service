import { useState } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { VehicleModelForm } from "./VehicleModelForm";
import { useCreateVehicleModel } from "../hooks/useCreateVehicleModel";
import type { VehicleModelFormValues } from "../schemas/vehicleModel.schema";

type CreateVehicleModelDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function CreateVehicleModelDialog({
  open,
  onClose,
}: CreateVehicleModelDialogProps) {
  const createVehicleModel = useCreateVehicleModel();
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(values: VehicleModelFormValues) {
    try {
      await createVehicleModel.mutateAsync({
        name: values.name.trim(),
      });

      toast.success("مدل خودرو با موفقیت ایجاد شد.");
      setFormKey((key) => key + 1);
      onClose();
    } catch {
      toast.error("ایجاد مدل خودرو با خطا مواجه شد.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen && !createVehicleModel.isPending) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>افزودن مدل خودرو</DialogTitle>
          <DialogDescription>
            نام مدل خودروی جدید را وارد کنید.
          </DialogDescription>
        </DialogHeader>

        <VehicleModelForm
          key={formKey}
          defaultValues={{ name: "" }}
          submitLabel="ایجاد مدل"
          isPending={createVehicleModel.isPending}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}
