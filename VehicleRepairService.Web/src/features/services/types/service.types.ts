export type Service = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  isActive: boolean;
};

export type CreateServiceRequest = {
  name: string;
  description: string | null;
  price: number;
};

export type UpdateServiceRequest = {
  name: string;
  description: string | null;
  price: number;
  isActive: boolean;
};
