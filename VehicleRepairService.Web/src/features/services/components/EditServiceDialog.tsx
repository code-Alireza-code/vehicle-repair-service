import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

import { ServiceForm } from "./ServiceForm";
import { useUpdateService } from "../hooks/useUpdateService";
import type { Service } from "../types/service.types";
import type { ServiceFormValues } from "../schemas/service.schema";

type EditServiceDialogProps = {
  service: Service | null;
  onClose: () => void;
};

export function EditServiceDialog({
  service,
  onClose,
}: EditServiceDialogProps) {
  const updateService = useUpdateService();
  const [isDeactivateDialogOpen, setIsDeactivateDialogOpen] = useState(false);

  useEffect(() => {
    updateService.reset();
  }, [service?.id]);

  async function handleSubmit(values: ServiceFormValues) {
    if (!service) return;

    try {
      await updateService.mutateAsync({
        id: service.id,
        data: {
          name: values.name.trim(),
          description: values.description.trim() || null,
          price: values.price,
          isActive: service.isActive,
        },
      });

      toast.success("خدمت با موفقیت ویرایش شد.");
      onClose();
    } catch {
      toast.error("ویرایش خدمت با خطا مواجه شد.");
    }
  }

  async function handleActivate() {
    if (!service) return;

    try {
      await updateService.mutateAsync({
        id: service.id,
        data: {
          name: service.name,
          description: service.description,
          price: service.price,
          isActive: true,
        },
      });

      toast.success("خدمت فعال شد.");
      onClose();
    } catch {
      toast.error("فعال‌سازی خدمت با خطا مواجه شد.");
    }
  }

  async function handleDeactivate() {
    if (!service) return;

    try {
      await updateService.mutateAsync({
        id: service.id,
        data: {
          name: service.name,
          description: service.description,
          price: service.price,
          isActive: false,
        },
      });

      toast.success("خدمت غیرفعال شد.");
      setIsDeactivateDialogOpen(false);
      onClose();
    } catch {
      toast.error("غیرفعال‌سازی خدمت با خطا مواجه شد.");
    }
  }

  return (
    <>
      <Dialog
        open={service !== null}
        onOpenChange={(open) => {
          if (!open && !updateService.isPending) {
            onClose();
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>ویرایش خدمت</DialogTitle>
            <DialogDescription>
              نام، توضیحات و قیمت خدمت را ویرایش کنید.
            </DialogDescription>
          </DialogHeader>

          {service && (
            <>
              <ServiceForm
                key={service.id}
                defaultValues={{
                  name: service.name,
                  description: service.description ?? "",
                  price: service.price,
                }}
                submitLabel="ذخیره تغییرات"
                isPending={updateService.isPending}
                onSubmit={handleSubmit}
              />

              <Button
                type="button"
                variant={service.isActive ? "destructive" : "default"}
                className="w-full"
                disabled={updateService.isPending}
                onClick={() => {
                  if (service.isActive) {
                    setIsDeactivateDialogOpen(true);
                  } else {
                    void handleActivate();
                  }
                }}
              >
                {service.isActive ? "غیرفعال‌سازی خدمت" : "فعال‌سازی خدمت"}
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={isDeactivateDialogOpen}
        onOpenChange={(open) => {
          if (!updateService.isPending) {
            setIsDeactivateDialogOpen(open);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>غیرفعال‌سازی خدمت</AlertDialogTitle>
            <AlertDialogDescription>
              آیا از غیرفعال‌سازی این خدمت مطمئن هستید؟ این خدمت دیگر برای ثبت
              نوبت جدید قابل انتخاب نخواهد بود.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={updateService.isPending}>
              انصراف
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={updateService.isPending}
              onClick={(event) => {
                event.preventDefault();
                void handleDeactivate();
              }}
            >
              تأیید غیرفعال‌سازی
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
