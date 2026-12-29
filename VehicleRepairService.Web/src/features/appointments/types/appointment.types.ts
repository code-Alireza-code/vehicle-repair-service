export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type Appointment = {
  id: number;
  vehicleId: number;
  vehicleModelName: string;
  vehicleYear: number;
  licensePlateFirstPart: string;
  licensePlateLetter: string;
  licensePlateSecondPart: string;
  licensePlateRegionCode: string;
  serviceId: number;
  serviceName: string;
  appointmentDateTime: string;
  status: AppointmentStatus;
  price: number;
  notes: string | null;
  createdAt: string;
};

export type CreateAppointmentRequest = {
  vehicleId: number;
  serviceId: number;
  appointmentDateTime: string;
  notes: string | null;
};
