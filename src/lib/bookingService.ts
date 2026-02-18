import { apiClient } from "./apiClient";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type PaymentStatus = "pending" | "paid" | "failed";

export type BookingDriverDetails = {
  name: string;
  licenseNumber: string;
  phone: string;
  age: number;
};

export type CreateBookingPayload = {
  carId: string;
  startDate: string;
  endDate: string;
  paymentMethod: "stripe" | "manual" | "cash";
  driverDetails: BookingDriverDetails;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDropoffFees?: {
    pickupLocation: string;
    dropoffLocation: string;
    pickUpFee: number;
    dropOffFee: number;
    total: number;
  };
  extraServices?: {
    serviceId: string;
    quantity: number;
  }[];
  protectionPlanId?: string;
  promoCode?: string;
};

export type BookingSummary = {
  _id: string;
  user?: {
    _id: string;
    name: string;
    email?: string;
  };
  car?: {
    _id: string;
    make: string;
    carModel: string;
    images?: string[];
    location?: string;
  };
  startDate: string;
  endDate: string;
  totalPrice: number;
  paymentMethod: "stripe" | "manual" | "cash";
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  pickupLocation?: string;
  dropoffLocation?: string;
};

export type BookingDetails = BookingSummary & {
  driverDetails?: BookingDriverDetails;
  pickupDropoffFees?: {
    pickupLocation: string;
    dropoffLocation: string;
    pickUpFee: number;
    dropOffFee: number;
    total: number;
  };
  promo?: {
    code: string;
    discountType: string;
    value: number;
    minOrderValue: number;
    discountAmount: number;
  };
  extraServices?: {
    service: {
      _id: string;
      name: string;
      description?: string;
      type: string;
    };
    quantity: number;
    priceAtBooking: number;
    total: number;
  }[];
  protectionPlan?: {
    plan: {
      _id: string;
      name: string;
      type: string;
      price: number;
    };
    priceAtBooking: number;
    type: "flat" | "per_day";
    total: number;
  };
};

export const createBooking = async (payload: CreateBookingPayload) => {
  const res = await apiClient.post<BookingDetails>("/bookings", payload);
  return res.data;
};

export const fetchBookings = async () => {
  const res = await apiClient.get<BookingSummary[]>("/bookings");
  return res.data;
};

export const fetchBookingById = async (id: string) => {
  const res = await apiClient.get<BookingDetails>(`/bookings/${id}`);
  return res.data;
};

export const updateBookingStatus = async (
  id: string,
  payload: Partial<{
    status: BookingStatus;
    paymentStatus: PaymentStatus;
  }>
) => {
  const res = await apiClient.put<BookingDetails>(
    `/bookings/${id}/status`,
    payload
  );
  return res.data;
};
export const updateBooking = async (id: string, payload: Partial<CreateBookingPayload>) => {
  const res = await apiClient.put<BookingDetails>(`/bookings/${id}`, payload);
  return res.data;
};

export const deleteBooking = async (id: string) => {
  const res = await apiClient.delete(`/bookings/${id}`);
  return res.data;
};
