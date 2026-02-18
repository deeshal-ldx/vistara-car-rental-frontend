import { apiClient } from "./apiClient";

export type ExtraServiceType = "per_day" | "per_rental";

export type ExtraService = {
  _id: string;
  name: string;
  description: string;
  price: number;
  type: ExtraServiceType;
  maxPrice?: number;
  icon?: string;
  isActive: boolean;
};

export type SaveExtraServicePayload = {
  name: string;
  description: string;
  price: number;
  type: ExtraServiceType;
  maxPrice?: number;
  icon?: string;
  isActive?: boolean;
};

export const fetchExtraServices = async () => {
  const res = await apiClient.get<ExtraService[]>("/extras");
  return res.data;
};

export const createExtraService = async (payload: SaveExtraServicePayload) => {
  const res = await apiClient.post<ExtraService>("/extras", payload);
  return res.data;
};

export const updateExtraService = async (
  id: string,
  payload: Partial<SaveExtraServicePayload>
) => {
  const res = await apiClient.put<ExtraService>(`/extras/${id}`, payload);
  return res.data;
};

export const deleteExtraService = async (id: string) => {
  const res = await apiClient.delete<{ message: string }>(`/extras/${id}`);
  return res.data;
};

