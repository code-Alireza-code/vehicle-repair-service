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
import { useCancelAppointment } from "../hooks/useCancelAppointment";
import type { Appointment } from "../types/appointment.types";

type CancelAppointmentDialogProps = {
  appointment: Appointment | null;
  open: boolean;
  onClose: () => void;
};

export function CancelAppointmentDialog({
  appointment,
  open,
  onClose,
}: CancelAppointmentDialogProps) {
  const cancelMutation = useCancelAppointment();

  async function handleCancel() {
    if (!appointment) return;

    try {
      await cancelMutation.mutateAsync(appointment.id);
      toast.success("نوبت با موفقیت لغو شد.");
      onClose();
    } catch {
      toast.error("لغو نوبت انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !cancelMutation.isPending) {
          onClose();
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>لغو نوبت</AlertDialogTitle>
          <AlertDialogDescription>
            آیا از لغو این نوبت اطمینان دارید؟
            {appointment && (
              <span className="mt-2 block font-medium text-foreground">
                {appointment.serviceName} — {appointment.vehicleModelName}
              </span>
            )}
            این عملیات قابل بازگشت نیست.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={cancelMutation.isPending}>
            انصراف
          </AlertDialogCancel>

          <AlertDialogAction
            disabled={!appointment || cancelMutation.isPending}
            onClick={(event) => {
              event.preventDefault();
              handleCancel();
            }}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {cancelMutation.isPending ? "در حال لغو..." : "لغو نوبت"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
