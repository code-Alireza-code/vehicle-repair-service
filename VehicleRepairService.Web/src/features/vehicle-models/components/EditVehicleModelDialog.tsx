import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { VehicleModelForm } from "./VehicleModelForm";
import { useUpdateVehicleModel } from "../hooks/useUpdateVehicleModel";
import type { VehicleModel } from "../types/vehicleModel.types";
import type { VehicleModelFormValues } from "../schemas/vehicleModel.schema";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type EditVehicleModelDialogProps = {
  vehicleModel: VehicleModel | null;
  onClose: () => void;
};

export function EditVehicleModelDialog({
  vehicleModel,
  onClose,
}: EditVehicleModelDialogProps) {
  const updateVehicleModel = useUpdateVehicleModel();

  useEffect(() => {
    updateVehicleModel.reset();
  }, [vehicleModel?.id]);

  async function handleSubmit(values: VehicleModelFormValues) {
    if (!vehicleModel) return;

    try {
      await updateVehicleModel.mutateAsync({
        id: vehicleModel.id,
        data: {
          name: values.name.trim(),
          isActive: vehicleModel.isActive,
        },
      });

      toast.success("مدل خودرو با موفقیت ویرایش شد.");
      onClose();
    } catch {
      toast.error("ویرایش مدل خودرو با خطا مواجه شد.");
    }
  }

  const [isDeactivateDialogOpen, setIsDeactivateDialogOpen] = useState(false);

  async function handleActivate() {
    if (!vehicleModel) return;

    try {
      await updateVehicleModel.mutateAsync({
        id: vehicleModel.id,
        data: {
          name: vehicleModel.name,
          isActive: true,
        },
      });

      toast.success("مدل خودرو فعال شد.");
      onClose();
    } catch {
      toast.error("فعال‌سازی مدل خودرو با خطا مواجه شد.");
    }
  }

  async function handleDeactivate() {
    if (!vehicleModel) return;

    try {
      await updateVehicleModel.mutateAsync({
        id: vehicleModel.id,
        data: {
          name: vehicleModel.name,
          isActive: false,
        },
      });

      toast.success("مدل خودرو غیرفعال شد.");
      setIsDeactivateDialogOpen(false);
      onClose();
    } catch {
      toast.error("غیرفعال‌سازی مدل خودرو با خطا مواجه شد.");
    }
  }
  return (
    <Dialog
      open={vehicleModel !== null}
      onOpenChange={(open) => {
        if (!open && !updateVehicleModel.isPending) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>ویرایش مدل خودرو</DialogTitle>
          <DialogDescription>
            نام و وضعیت مدل خودرو را ویرایش کنید.
          </DialogDescription>
        </DialogHeader>

        {vehicleModel && (
          <VehicleModelForm
            key={vehicleModel.id}
            defaultValues={{
              name: vehicleModel.name,
            }}
            submitLabel="ذخیره تغییرات"
            isPending={updateVehicleModel.isPending}
            onSubmit={handleSubmit}
          />
        )}
        {vehicleModel && (
          <Button
            type="button"
            variant={vehicleModel.isActive ? "destructive" : "outline"}
            className="w-full"
            disabled={updateVehicleModel.isPending}
            onClick={() => {
              if (vehicleModel.isActive) {
                setIsDeactivateDialogOpen(true);
              } else {
                void handleActivate();
              }
            }}
          >
            {vehicleModel.isActive ? "غیرفعال‌سازی مدل" : "فعال‌سازی مدل"}
          </Button>
        )}
      </DialogContent>
      <AlertDialog
        open={isDeactivateDialogOpen}
        onOpenChange={setIsDeactivateDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>غیرفعال‌سازی مدل خودرو</AlertDialogTitle>
            <AlertDialogDescription>
              آیا از غیرفعال‌سازی این مدل خودرو مطمئن هستید؟ این مدل دیگر برای
              ثبت خودروهای جدید قابل انتخاب نخواهد بود.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={updateVehicleModel.isPending}>
              انصراف
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={updateVehicleModel.isPending}
              onClick={(event) => {
                event.preventDefault();
                handleDeactivate();
              }}
            >
              تأیید غیرفعال‌سازی
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
