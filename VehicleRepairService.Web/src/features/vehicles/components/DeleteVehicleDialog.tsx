import { toast } from "sonner";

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

import { useDeleteVehicle } from "../hooks/useDeleteVehicle";
import type { Vehicle } from "../types/vehicle.types";

type DeleteVehicleDialogProps = {
  vehicle: Vehicle | null;
  onClose: () => void;
};

export function DeleteVehicleDialog({
  vehicle,
  onClose,
}: DeleteVehicleDialogProps) {
  const deleteVehicle = useDeleteVehicle();

  function handleDelete() {
    if (!vehicle) return;

    deleteVehicle.mutate(vehicle.id, {
      onSuccess: () => {
        toast.success("خودرو با موفقیت حذف شد.");
        onClose();
      },
      onError: () => {
        toast.error(
          "حذف خودرو با خطا مواجه شد. ممکن است برای آن نوبت فعالی وجود داشته باشد.",
        );
      },
    });
  }

  return (
    <AlertDialog
      open={vehicle !== null}
      onOpenChange={(open) => {
        if (!open && !deleteVehicle.isPending) onClose();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>حذف خودرو</AlertDialogTitle>
          <AlertDialogDescription>
            آیا از حذف خودروی <strong>{vehicle?.vehicleModelName}</strong> مطمئن
            هستید؟ این عملیات قابل بازگشت نیست.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteVehicle.isPending}>
            انصراف
          </AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            disabled={deleteVehicle.isPending}
            onClick={(event) => {
              event.preventDefault();
              handleDelete();
            }}
          >
            {deleteVehicle.isPending ? "در حال حذف..." : "حذف خودرو"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
