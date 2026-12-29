import { useState } from "react";
import {
  CalendarDays,
  CarFront,
  UserRound,
  Wrench,
  Check,
  X,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

import type { AdminAppointment } from "../types/adminAppointment.types";
import { useUpdateAdminAppointmentStatus } from "../hooks/useUpdateAdminAppointmentStatus";

import { Badge } from "@/components/ui/badge";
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
import {
  formatPersianCurrency,
  formatPersianNumber,
} from "@/lib/formatters";

const statusLabels = {
  Pending: "در انتظار تأیید",
  Confirmed: "تأیید شده",
  Completed: "تکمیل شده",
  Cancelled: "لغو شده",
};

const statusStyles = {
  Pending: "bg-amber-100 text-amber-800 hover:bg-amber-100",
  Confirmed: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  Completed: "bg-green-100 text-green-800 hover:bg-green-100",
  Cancelled: "bg-red-100 text-red-800 hover:bg-red-100",
};

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "medium",
  timeStyle: "short",
});

type AdminAppointmentCardProps = {
  appointment: AdminAppointment;
};

export function AdminAppointmentCard({
  appointment,
}: AdminAppointmentCardProps) {
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);

  const updateStatus = useUpdateAdminAppointmentStatus();

  const isPending =
    updateStatus.isPending &&
    updateStatus.variables?.appointmentId === appointment.id;

  async function handleStatusChange(status: 1 | 2 | 3) {
    try {
      await updateStatus.mutateAsync({
        appointmentId: appointment.id,
        status,
      });

      setIsCancelDialogOpen(false);
      toast.success("وضعیت نوبت با موفقیت تغییر کرد.");
    } catch {
      toast.error("تغییر وضعیت نوبت با خطا مواجه شد.");
    }
  }

  return (
    <div className="rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">
          نوبت #{formatPersianNumber(appointment.id)}
        </p>

        <Badge className={statusStyles[appointment.status]}>
          {statusLabels[appointment.status]}
        </Badge>
      </div>

      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <UserRound className="size-4 shrink-0 text-muted-foreground" />
          <span>{appointment.customerUsername}</span>
        </div>

        <div className="flex items-center gap-2">
          <CarFront className="size-4 shrink-0 text-muted-foreground" />
          <span>
            {appointment.vehicleModelName} {appointment.vehicleYear}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Wrench className="size-4 shrink-0 text-muted-foreground" />
          <span>{appointment.serviceName}</span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
          <span>
            {dateFormatter.format(new Date(appointment.appointmentDateTime))}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="text-sm text-muted-foreground">
          پلاک: {appointment.licensePlateFirstPart}{" "}
          {appointment.licensePlateLetter} {appointment.licensePlateSecondPart}{" "}
          {appointment.licensePlateRegionCode}
        </p>

        <p className="font-semibold tabular-nums">
          {formatPersianCurrency(appointment.price)}
        </p>
      </div>

      {appointment.status === "Pending" && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={updateStatus.isPending}
            onClick={() => void handleStatusChange(1)}
          >
            <Check className="size-4" />
            تأیید نوبت
          </Button>

          <Button
            size="sm"
            variant="destructive"
            disabled={updateStatus.isPending}
            onClick={() => setIsCancelDialogOpen(true)}
          >
            <X className="size-4" />
            لغو نوبت
          </Button>
        </div>
      )}

      {appointment.status === "Confirmed" && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={updateStatus.isPending}
            onClick={() => void handleStatusChange(2)}
          >
            <CheckCircle2 className="size-4" />
            تکمیل نوبت
          </Button>

          <Button
            size="sm"
            variant="destructive"
            disabled={updateStatus.isPending}
            onClick={() => setIsCancelDialogOpen(true)}
          >
            <X className="size-4" />
            لغو نوبت
          </Button>
        </div>
      )}

      <AlertDialog
        open={isCancelDialogOpen}
        onOpenChange={setIsCancelDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>لغو نوبت</AlertDialogTitle>
            <AlertDialogDescription>
              آیا از لغو این نوبت اطمینان دارید؟ این عملیات وضعیت نوبت را به
              «لغو شده» تغییر می‌دهد.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>انصراف</AlertDialogCancel>

            <AlertDialogAction
              disabled={isPending}
              onClick={(event) => {
                event.preventDefault();
                void handleStatusChange(3);
              }}
            >
              {isPending ? "در حال لغو..." : "تأیید لغو نوبت"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
