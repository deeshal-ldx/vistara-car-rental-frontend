import { apiClient } from "./apiClient";

export type Location = {
    _id: string;
    name: string;
    pickUpFee: number;
    dropOffFee: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
};

export type GetLocationsResponse = {
    success: boolean;
    total: number;
    page: number;
    pages: number;
    limit: number;
    data: Location[];
};

export const fetchLocations = async (filters?: {
    isActive?: boolean;
    search?: string;
    page?: number;
    limit?: number;
}): Promise<GetLocationsResponse> => {
    const params: Record<string, string> = {};

    if (filters?.isActive !== undefined) params.isActive = String(filters.isActive);
    if (filters?.search) params.search = filters.search;
    if (filters?.page !== undefined) params.page = String(filters.page);
    if (filters?.limit !== undefined) params.limit = String(filters.limit);

    const res = await apiClient.get<GetLocationsResponse>("/locations", {
        params,
    });

    return res.data;
};

export const fetchLocationById = async (id: string): Promise<Location> => {
    const res = await apiClient.get<{ success: boolean; data: Location }>(`/locations/${id}`);
    return res.data.data;
};

export type SaveLocationPayload = {
    name: string;
    pickUpFee: number;
    dropOffFee: number;
    isActive: boolean;
};

export const createLocation = async (payload: SaveLocationPayload) => {
    const res = await apiClient.post<{ success: boolean; data: Location }>("/locations", payload);
    return res.data;
};

export const updateLocation = async (id: string, payload: Partial<SaveLocationPayload>) => {
    const res = await apiClient.patch<{ success: boolean; data: Location }>(`/locations/${id}`, payload);
    return res.data;
};

export const deleteLocation = async (id: string) => {
    const res = await apiClient.delete<{ success: boolean; message: string }>(`/locations/${id}`);
    return res.data;
};
