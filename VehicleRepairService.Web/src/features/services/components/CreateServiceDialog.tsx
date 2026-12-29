import { useState } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ServiceForm } from "./ServiceForm";
import { useCreateService } from "../hooks/useCreateService";
import type { ServiceFormValues } from "../schemas/service.schema";

type CreateServiceDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function CreateServiceDialog({
  open,
  onClose,
}: CreateServiceDialogProps) {
  const createService = useCreateService();
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(values: ServiceFormValues) {
    try {
      await createService.mutateAsync({
        name: values.name.trim(),
        description: values.description.trim() || null,
        price: values.price,
      });

      toast.success("خدمت با موفقیت ایجاد شد.");
      setFormKey((key) => key + 1);
      onClose();
    } catch {
      toast.error("ایجاد خدمت با خطا مواجه شد.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen && !createService.isPending) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>افزودن خدمت</DialogTitle>
          <DialogDescription>اطلاعات خدمت جدید را وارد کنید.</DialogDescription>
        </DialogHeader>

        <ServiceForm
          key={formKey}
          defaultValues={{
            name: "",
            description: "",
            price: undefined as unknown as number,
          }}
          submitLabel="ایجاد خدمت"
          isPending={createService.isPending}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}
