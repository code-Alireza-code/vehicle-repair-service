import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { useCreateAppointment } from "../hooks/useCreateAppointment";
import { createAppointmentSchema } from "../schemas/createAppointment.schema";
import type { Vehicle } from "@/features/vehicles/types/vehicle.types";
import type { Service } from "@/features/services/types/service.types";
import { VehicleSelectionStep } from "./VehicleSelectionStep";
import { ServiceSelectionStep } from "./ServiceSelectionStep";
import { DateTimeSelectionStep } from "./DateTimeSelectionStep";
import { AppointmentReviewStep } from "./AppointmentReviewStep";
import { useServices } from "@/features/services/hooks/useServices";

const steps = ["انتخاب خودرو", "انتخاب خدمت", "انتخاب زمان", "بررسی و ثبت"];

type AppointmentBookingProps = {
  initialServiceId: number | null;
};

export default function AppointmentBooking({
  initialServiceId,
}: AppointmentBookingProps) {
  const navigate = useNavigate();
  const createMutation = useCreateAppointment();
  const { data: services = [] } = useServices();

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [appointmentDateTime, setAppointmentDateTime] = useState<string | null>(
    null,
  );
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!initialServiceId || selectedService) return;

    const service = services.find(
      (service) => service.id === initialServiceId && service.isActive,
    );

    if (service) {
      setSelectedService(service);
    }
  }, [initialServiceId, services, selectedService]);

  function handleNext() {
    if (currentStep === 0 && !selectedVehicle) {
      toast.error("لطفاً خودروی موردنظر را انتخاب کنید.");
      return;
    }

    if (currentStep === 1 && !selectedService) {
      toast.error("لطفاً خدمت موردنظر را انتخاب کنید.");
      return;
    }

    if (currentStep === 2) {
      const result =
        createAppointmentSchema.shape.appointmentDateTime.safeParse(
          appointmentDateTime ?? "",
        );

      if (
        !result.success ||
        new Date(appointmentDateTime!).getTime() <= Date.now()
      ) {
        toast.error("لطفاً تاریخ و ساعت معتبری در آینده انتخاب کنید.");
        return;
      }
    }

    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  }

  function handleBack() {
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  async function handleSubmit() {
    if (!selectedVehicle || !selectedService || !appointmentDateTime) {
      toast.error("اطلاعات نوبت کامل نیست.");
      return;
    }

    const formData = {
      vehicleId: selectedVehicle.id,
      serviceId: selectedService.id,
      appointmentDateTime,
      notes,
    };

    const validation = createAppointmentSchema.safeParse(formData);

    if (!validation.success) {
      toast.error("لطفاً اطلاعات نوبت را بررسی کنید.");
      return;
    }

    try {
      await createMutation.mutateAsync({
        ...validation.data,
        notes: validation.data.notes.trim() || null,
      });

      toast.success("نوبت شما با موفقیت ثبت شد.");

      await navigate({ to: "/customer/appointments" });
    } catch {
      toast.error(
        "ثبت نوبت انجام نشد. ممکن است خودرو نوبت فعال دیگری داشته باشد یا اطلاعات انتخاب‌شده معتبر نباشد.",
      );
    }
  }

  return (
    <div>
      <PageHeader
        title="ثبت نوبت جدید"
        description="مراحل زیر را تکمیل کنید تا نوبت تعمیر خودرو ثبت شود."
      />

      <div className="mb-8 grid grid-cols-4 gap-2">
        {steps.map((step, index) => (
          <div key={step} className="space-y-2">
            <div
              className={`h-1.5 rounded-full ${
                index <= currentStep ? "bg-primary" : "bg-muted"
              }`}
            />
            <p
              className={`text-center text-xs ${
                index === currentStep
                  ? "font-semibold text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {step}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <h2 className="mb-5 text-lg font-semibold">{steps[currentStep]}</h2>

        {currentStep === 0 && (
          <VehicleSelectionStep
            selectedVehicleId={selectedVehicle?.id ?? null}
            onSelect={setSelectedVehicle}
          />
        )}

        {currentStep === 1 && (
          <ServiceSelectionStep
            selectedServiceId={selectedService?.id ?? null}
            onSelect={setSelectedService}
          />
        )}

        {currentStep === 2 && (
          <DateTimeSelectionStep
            selectedDateTime={appointmentDateTime}
            onSelect={(value) => setAppointmentDateTime(value || null)}
          />
        )}

        {currentStep === 3 &&
          selectedVehicle &&
          selectedService &&
          appointmentDateTime && (
            <AppointmentReviewStep
              vehicle={selectedVehicle}
              service={selectedService}
              appointmentDateTime={appointmentDateTime}
              notes={notes}
              onNotesChange={setNotes}
            />
          )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t pt-5">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0 || createMutation.isPending}
          >
            مرحله قبل
          </Button>

          {currentStep < steps.length - 1 ? (
            <Button onClick={handleNext}>مرحله بعد</Button>
          ) : (
            <Button
              onClick={() => void handleSubmit()}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "در حال ثبت..." : "ثبت نهایی نوبت"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
