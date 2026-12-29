import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import {
  vehicleModelSchema,
  type VehicleModelFormValues,
} from "../schemas/vehicleModel.schema";

type VehicleModelFormProps = {
  defaultValues: VehicleModelFormValues;
  submitLabel: string;
  isPending: boolean;
  onSubmit: (values: VehicleModelFormValues) => void;
};

export function VehicleModelForm({
  defaultValues,
  submitLabel,
  isPending,
  onSubmit,
}: VehicleModelFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VehicleModelFormValues>({
    resolver: zodResolver(vehicleModelSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Field>
        <FieldLabel htmlFor="name">نام مدل خودرو</FieldLabel>
        <Input
          id="name"
          placeholder="مثلاً پژو ۲۰۶"
          {...register("name")}
          aria-invalid={!!errors.name}
        />
        <FieldError>{errors.name?.message}</FieldError>
      </Field>

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "در حال ذخیره..." : submitLabel}
      </Button>
    </form>
  );
}
