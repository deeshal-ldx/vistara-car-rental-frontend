import { apiClient } from "./apiClient";

export type CarSpecs = {
  seats: number;
  transmission: "Automatic" | "Manual";
  fuelType: "Diesel" | "Gasoline" | "Electric" | "Hybrid";
  mileage: "Limited" | "Unlimited";
  fuelPolicy: "Same to Same" | "Full to Full";
  airConditioning: boolean;
};

export type Car = {
  _id: string;
  make: string;
  carModel: string;
  year: number;
  type: string;
  pricePerDay: number;
  currency: "MUR";
  location: string;
  isAvailable: boolean;
  images: string[];
  featuredImage: string;
  specs: CarSpecs;
  features: string[];
  description?: string;
  pickupDropoffLocations?: {
    name: string;
    pickUpFee: number;
    dropOffFee: number;
  }[];
};

export type CarFilters = {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  type?: string;
  startDate?: string;
  endDate?: string;
  transmission?: string;
  fuelType?: string;
  seats?: number;
  mileage?: string;
  fuelPolicy?: string;
  features?: string[];
};

type GetCarsResponse = {
  success: boolean;
  count: number;
  data: Car[];
};

export const fetchCars = async (filters?: any): Promise<Car[]> => {
  const params: Record<string, string> = {};

  if (filters?.pickupLocation) params.pickupLocation = filters.pickupLocation;
  if (filters?.dropoffLocation) params.dropoffLocation = filters.dropoffLocation;
  if (filters?.minPrice !== undefined)
    params.minPrice = String(filters.minPrice);
  if (filters?.maxPrice !== undefined)
    params.maxPrice = String(filters.maxPrice);
  if (filters?.type) params.type = filters.type;
  if (filters?.startDate) params.startDate = filters.startDate;
  if (filters?.endDate) params.endDate = filters.endDate;
  if (filters?.transmission) params.transmission = filters.transmission;
  if (filters?.fuelType) params.fuelType = filters.fuelType;
  if (filters?.seats !== undefined) params.seats = String(filters.seats);
  if (filters?.mileage) params.mileage = filters.mileage;
  if (filters?.fuelPolicy) params.fuelPolicy = filters.fuelPolicy;
  if (filters?.features && filters.features.length > 0) {
    params.features = filters.features.join(",");
  }

  const res = await apiClient.get<GetCarsResponse>("/cars", {
    params,
  });

  return res.data.data;
};

export const fetchCarById = async (id: string): Promise<Car> => {
  const res = await apiClient.get<Car>(`/cars/${id}`);
  return res.data;
};

export type SaveCarPayload = {
  make: string;
  carModel: string;
  year: number;
  type: string;
  pricePerDay: number;
  currency?: "MUR";
  location: string;
  isAvailable: boolean;
  images: string[];
  featuredImage: string;
  specs: CarSpecs;
  features: string[];
  description?: string;
  pickupDropoffLocations?: {
    name: string;
    pickUpFee: number;
    dropOffFee: number;
  }[];
};

export const createCar = async (payload: SaveCarPayload) => {
  const res = await apiClient.post<Car>("/cars", payload);
  return res.data;
};

export const updateCar = async (id: string, payload: Partial<SaveCarPayload>) => {
  const res = await apiClient.put<Car>(`/cars/${id}`, payload);
  return res.data;
};

export const deleteCar = async (id: string) => {
  const res = await apiClient.delete<{ message: string }>(`/cars/${id}`);
  return res.data;
};

