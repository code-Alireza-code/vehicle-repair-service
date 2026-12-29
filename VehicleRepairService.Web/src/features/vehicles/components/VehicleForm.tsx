import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const licensePlateLetters = [
  "ا",
  "ب",
  "پ",
  "ت",
  "ز",
  "ف",
  "ش",
  "ج",
  "د",
  "س",
  "ص",
  "ط",
  "ک",
  "گ",
  "ع",
  "ق",
  "ل",
  "م",
  "ن",
  "و",
  "ه",
  "ی",
] as const;

import { useVehicleModels } from "@/features/vehicle-models/hooks/useVehicleModels";
import {
  vehicleSchema,
  type VehicleFormValues,
} from "../schemas/vehicle.schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toEnglishDigits } from "@/lib/toEnglishDigits";
import { getJalaliYear } from "@/lib/getJalaliYear";

type VehicleFormProps = {
  initialValues?: VehicleFormValues;
  onSubmit: (values: VehicleFormValues) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
};

const defaultValues: VehicleFormValues = {
  vehicleModelId: 0,
  year: getJalaliYear(),
  licensePlateFirstPart: "",
  licensePlateLetter: "",
  licensePlateSecondPart: "",
  licensePlateRegionCode: "",
};

export function VehicleForm({
  initialValues = defaultValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = "ذخیره خودرو",
}: VehicleFormProps) {
  const {
    data: vehicleModels,
    isLoading: isLoadingModels,
    isError: isModelsError,
    refetch,
  } = useVehicleModels();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: initialValues,
  });

  const activeModels = vehicleModels?.filter((model) => model.isActive) ?? [];

  if (isLoadingModels) {
    return (
      <p className="py-4 text-sm text-muted-foreground">
        در حال دریافت مدل‌های خودرو...
      </p>
    );
  }

  if (isModelsError) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-destructive">
          دریافت مدل‌های خودرو با خطا مواجه شد.
        </p>
        <Button type="button" variant="outline" onClick={() => refetch()}>
          تلاش مجدد
        </Button>
      </div>
    );
  }

  if (activeModels.length === 0) {
    return (
      <p className="py-4 text-sm text-muted-foreground">
        در حال حاضر هیچ مدل خودروی فعالی برای انتخاب وجود ندارد.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="vehicleModelId">مدل خودرو</Label>
        <select
          id="vehicleModelId"
          {...register("vehicleModelId", { valueAsNumber: true })}
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        >
          <option value={0}>مدل خودرو را انتخاب کنید</option>
          {activeModels.map((model) => (
            <option key={model.id} value={model.id}>
              {model.name}
            </option>
          ))}
        </select>
        {errors.vehicleModelId && (
          <p className="text-sm text-destructive">
            {errors.vehicleModelId.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="year">سال ساخت</Label>
        <Input
          id="year"
          type="number"
          {...register("year", { valueAsNumber: true })}
        />
        {errors.year && (
          <p className="text-sm text-destructive">{errors.year.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>شماره پلاک</Label>
        <div dir="ltr" className="grid grid-cols-4 gap-2">
          <Input
            aria-label="دو رقم اول پلاک"
            placeholder="دو رقم اول"
            maxLength={2}
            inputMode="numeric"
            className="text-center"
            {...register("licensePlateFirstPart", {
              setValueAs: toEnglishDigits,
            })}
          />

          <div dir="rtl">
            <Controller
              name="licensePlateLetter"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value || undefined}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    aria-label="حرف پلاک"
                    className="w-full justify-center"
                  >
                    <SelectValue placeholder="حرف" />
                  </SelectTrigger>

                  <SelectContent>
                    {licensePlateLetters.map((letter) => (
                      <SelectItem key={letter} value={letter}>
                        {letter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <Input
            aria-label="سه رقم پلاک"
            placeholder="سه رقم "
            maxLength={3}
            inputMode="numeric"
            className="text-center"
            {...register("licensePlateSecondPart", {
              setValueAs: toEnglishDigits,
            })}
          />
          <Input
            aria-label="کد منطقه پلاک"
            placeholder="کد منطقه"
            maxLength={2}
            inputMode="numeric"
            className="text-center"
            {...register("licensePlateRegionCode", {
              setValueAs: toEnglishDigits,
            })}
          />
        </div>

        <div className="space-y-1">
          {errors.licensePlateFirstPart && (
            <p className="text-sm text-destructive">
              {errors.licensePlateFirstPart.message}
            </p>
          )}
          {errors.licensePlateLetter && (
            <p className="text-sm text-destructive">
              {errors.licensePlateLetter.message}
            </p>
          )}
          {errors.licensePlateSecondPart && (
            <p className="text-sm text-destructive">
              {errors.licensePlateSecondPart.message}
            </p>
          )}
          {errors.licensePlateRegionCode && (
            <p className="text-sm text-destructive">
              {errors.licensePlateRegionCode.message}
            </p>
          )}
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "در حال ذخیره..." : submitLabel}
      </Button>
    </form>
  );
}
