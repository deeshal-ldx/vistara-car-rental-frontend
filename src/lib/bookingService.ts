import { apiClient } from "./apiClient";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type PaymentStatus = "pending" | "paid" | "failed";

export type BookingDriverDetails = {
  name?: string;
  firstName: string;
  lastName: string;
  licenseNumber?: string;
  phone: string;
  email?: string;
  age?: number;
  ageGroup?: "18-29" | "30-69" | "70+";
  country?: string;
};

export type CreateBookingPayload = {
  carId: string;
  startDate: string;
  endDate: string;
  paymentMethod: "mobipaid" | "manual" | "cash";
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
  bookingType?: "rental" | "airport_transfer";
  airportTransferDetails?: {
    transferType: "one_way" | "two_way";
    numberOfTravelers: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    flightNumber?: string;
    pickupTime?: string;
    returnDate?: string;
    returnTime?: string;
    additionalInfo?: string;
  };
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
  paymentMethod: "mobipaid" | "manual" | "cash";
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  pickupLocation?: string;
  dropoffLocation?: string;
  bookingType?: "rental" | "airport_transfer";
  createdAt?: string;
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
  bookingType?: "rental" | "airport_transfer";
  airportTransferDetails?: {
    transferType: "one_way" | "two_way";
    numberOfTravelers: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    flightNumber?: string;
    pickupTime?: string;
    returnDate?: string;
    returnTime?: string;
    additionalInfo?: string;
  };
};

export type BookingListFilters = {
  status?: string;
  paymentStatus?: string;
  carId?: string;
  userId?: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  startDateFrom?: string;
  startDateTo?: string;
  bookingDate?: string;
  bookingType?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type BookingStats = {
  totalRevenue: number;
  pendingCount: number;
  confirmedCount: number;
  completedCount: number;
  cancelledCount: number;
  paidRevenue: number;
};

export type BookingListResponse = {
  success: boolean;
  total: number;
  page: number;
  pages: number;
  limit: number;
  stats: BookingStats;
  data: BookingSummary[];
};

export const createBooking = async (payload: CreateBookingPayload) => {
  const res = await apiClient.post<{ success: boolean; data: BookingDetails }>("/bookings", payload);
  return res.data.data || res.data;
};

export const fetchBookings = async (
  filters?: BookingListFilters,
): Promise<BookingListResponse> => {
  const params: Record<string, string> = {};

  if (filters?.status) params.status = filters.status;
  if (filters?.paymentStatus) params.paymentStatus = filters.paymentStatus;
  if (filters?.carId) params.carId = filters.carId;
  if (filters?.userId) params.userId = filters.userId;
  if (filters?.pickupLocation) params.pickupLocation = filters.pickupLocation;
  if (filters?.dropoffLocation) params.dropoffLocation = filters.dropoffLocation;
  if (filters?.startDateFrom) params.startDateFrom = filters.startDateFrom;
  if (filters?.startDateTo) params.startDateTo = filters.startDateTo;
  if (filters?.bookingDate) params.bookingDate = filters.bookingDate;
  if (filters?.bookingType) params.bookingType = filters.bookingType;
  if (filters?.search) params.search = filters.search;
  if (filters?.page !== undefined) params.page = String(filters.page);
  if (filters?.limit !== undefined) params.limit = String(filters.limit);
  if (filters?.sortBy) params.sortBy = filters.sortBy;
  if (filters?.sortOrder) params.sortOrder = filters.sortOrder;

  const res = await apiClient.get<BookingListResponse>("/bookings", {
    params,
  });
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

export const fetchMyCurrentBookings = async (): Promise<BookingSummary[]> => {
  const res = await apiClient.get<BookingSummary[]>("/bookings/me/current");
  return res.data;
};

export const fetchMyPastBookings = async (): Promise<BookingSummary[]> => {
  const res = await apiClient.get<BookingSummary[]>("/bookings/me/past");
  return res.data;
};

export const fetchMyBookingDetails = async (id: string): Promise<BookingDetails> => {
  const res = await apiClient.get<BookingDetails>(`/bookings/me/${id}`);
  return res.data;
};
