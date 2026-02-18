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
};

export type SavePromoCodePayload = {
  code: string;
  discountType: PromoDiscountType;
  value: number;
  expiryDate: string;
  minOrderValue?: number;
  isActive?: boolean;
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

export const fetchPromoCodes = async () => {
  const res = await apiClient.get<PromoCode[]>("/promos");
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
  const res = await apiClient.put<PromoCode>(`/promos/${id}`, payload);
  return res.data;
};
