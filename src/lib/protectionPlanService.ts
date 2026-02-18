import { apiClient } from "./apiClient";

export type ProtectionPlan = {
    _id: string;
    name: string;
    subtitle: string;
    features: string[];
    price: number;
    type: "flat" | "per_day";
    isActive: boolean;
};

export type SaveProtectionPlanPayload = {
    name: string;
    subtitle: string;
    features: string[];
    price: number;
    type: "flat" | "per_day";
    isActive?: boolean;
};

export const fetchProtectionPlans = async (): Promise<ProtectionPlan[]> => {
    const res = await apiClient.get<ProtectionPlan[]>("/protection-plans");
    return res.data;
};

export const fetchProtectionPlanById = async (id: string): Promise<ProtectionPlan> => {
    const res = await apiClient.get<ProtectionPlan>(`/protection-plans/${id}`);
    return res.data;
};

export const createProtectionPlan = async (
    payload: SaveProtectionPlanPayload
): Promise<ProtectionPlan> => {
    const res = await apiClient.post<ProtectionPlan>("/protection-plans", payload);
    return res.data;
};

export const updateProtectionPlan = async (
    id: string,
    payload: Partial<SaveProtectionPlanPayload>
): Promise<ProtectionPlan> => {
    const res = await apiClient.put<ProtectionPlan>(
        `/protection-plans/${id}`,
        payload
    );
    return res.data;
};

export const deleteProtectionPlan = async (
    id: string
): Promise<{ message: string }> => {
    const res = await apiClient.delete<{ message: string }>(
        `/protection-plans/${id}`
    );
    return res.data;
};
