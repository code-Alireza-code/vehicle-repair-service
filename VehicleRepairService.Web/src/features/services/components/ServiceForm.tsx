import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import {
  serviceSchema,
  type ServiceFormValues,
} from "../schemas/service.schema";

type ServiceFormProps = {
  defaultValues: ServiceFormValues;
  submitLabel: string;
  isPending: boolean;
  onSubmit: (values: ServiceFormValues) => void;
};

const priceFormatter = new Intl.NumberFormat("fa-IR", {
  maximumFractionDigits: 0,
});

function toEnglishDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(
      code >= 0x06f0 && code <= 0x06f9 ? code - 0x06f0 : code - 0x0660,
    );
  });
}

function parsePrice(value: string): number | undefined {
  const normalized = toEnglishDigits(value).replace(/[^\d]/g, "");

  if (!normalized) return undefined;

  return Number(normalized);
}

function formatPrice(value: string): string {
  const digits = toEnglishDigits(value).replace(/[^\d]/g, "");

  if (!digits) return "";

  return priceFormatter.format(Number(digits));
}

export function ServiceForm({
  defaultValues,
  submitLabel,
  isPending,
  onSubmit,
}: ServiceFormProps) {
  const [priceInput, setPriceInput] = useState(
    defaultValues.price != null
      ? priceFormatter.format(defaultValues.price)
      : "",
  );

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Field>
        <FieldLabel htmlFor="name">نام خدمت</FieldLabel>
        <Input
          id="name"
          placeholder="مثلاً تعویض روغن"
          {...register("name")}
          aria-invalid={!!errors.name}
        />
        <FieldError>{errors.name?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="description">توضیحات</FieldLabel>
        <Textarea
          id="description"
          placeholder="توضیحات اختیاری درباره خدمت"
          rows={3}
          {...register("description")}
          aria-invalid={!!errors.description}
        />
        <FieldError>{errors.description?.message}</FieldError>
        <p className="text-xs text-muted-foreground">حداکثر ۵۰۰ کاراکتر</p>
      </Field>

      <Field>
        <FieldLabel htmlFor="price">قیمت (تومان)</FieldLabel>

        <Controller
          name="price"
          control={control}
          render={({ field }) => (
            <Input
              id="price"
              type="text"
              inputMode="numeric"
              placeholder="مثلاً ۵۰۰٬۰۰۰"
              value={priceInput}
              onChange={(event) => {
                const value = event.target.value;
                const normalized = toEnglishDigits(value)
                  .replace(/[٬,]/g, "")
                  .replace(/[٫]/g, ".");

                if (!/^\d*$/.test(normalized)) return;

                setPriceInput(formatPrice(normalized));
                field.onChange(parsePrice(normalized));
              }}
              onBlur={field.onBlur}
              ref={field.ref}
              aria-invalid={!!errors.price}
            />
          )}
        />

        <FieldError>{errors.price?.message}</FieldError>
      </Field>

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "در حال ذخیره..." : submitLabel}
      </Button>
    </form>
  );
}
