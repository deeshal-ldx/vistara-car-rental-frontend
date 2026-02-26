import { apiClient } from "./apiClient";

export type PromoDiscountType = "percentage" | "fixed";

export type PromoCode = {
  _id: string;
  code: string;
  discountType: PromoDiscountType;
  value: number;
  expiryDate: string;
  minOrderValue?: number;
  isActive: boolean;
  maxUsage?: number;
  usedCount: number;
  stats?: {
    totalDiscount: number;
    totalRevenue: number;
    isExpired: boolean;
  };
};

export type AdminPromoStats = {
  totalPromos: number;
  usedPromos: number;
  unusedPromos: number;
  activePromos: number;
  expiredPromos: number;
};

export type PromosListResponse = {
  success: boolean;
  total: number;
  page: number;
  pages: number;
  limit: number;
  stats: AdminPromoStats;
  data: PromoCode[];
};

export type SavePromoCodePayload = {
  code: string;
  discountType: PromoDiscountType;
  value: number;
  expiryDate: string;
  minOrderValue?: number;
  isActive?: boolean;
  maxUsage?: number;
};

export type ApplyPromoResponse = {
  code: string;
  discountAmount: number;
  finalTotal: number;
};

export const createPromoCode = async (payload: SavePromoCodePayload) => {
  const res = await apiClient.post<PromoCode>("/promos", payload);
  return res.data;
};

export const fetchPromoCodes = async (filters?: {
  search?: string;
  usageStatus?: "used" | "unused" | "all";
  page?: number;
  limit?: number;
}) => {
  const params: Record<string, string> = {};
  if (filters?.search) params.search = filters.search;
  if (filters?.usageStatus) params.usageStatus = filters.usageStatus;
  if (filters?.page) params.page = String(filters.page);
  if (filters?.limit) params.limit = String(filters.limit);

  const res = await apiClient.get<PromosListResponse>("/promos", { params });
  return res.data;
};

export const applyPromoCode = async (code: string, orderTotal: number) => {
  const res = await apiClient.post<ApplyPromoResponse>("/promos/apply", {
    code,
    orderTotal,
  });
  return res.data;
};

export const deletePromoCode = async (id: string) => {
  const res = await apiClient.delete<{ message: string }>(`/promos/${id}`);
  return res.data;
};
export const fetchPromoCodeById = async (id: string) => {
  const res = await apiClient.get<PromoCode>(`/promos/${id}`);
  return res.data;
};

export const updatePromoCode = async (id: string, payload: Partial<SavePromoCodePayload>) => {
  const res = await apiClient.patch<PromoCode>(`/promos/${id}`, payload);
  return res.data;
};
