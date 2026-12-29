export type AdminAppointment = {
  id: number;
  customerId: string;
  customerUsername: string;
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
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  price: number;
  notes: string | null;
  createdAt: string;
};
