import { apiClient } from './apiClient';

export interface Lead {
    _id: string;
    fullName: string;
    email: string;
    message: string;
    isAgreed: boolean;
    status: 'new' | 'contacted' | 'resolved' | 'ignored';
    source?: string;
    createdAt: string;
    updatedAt: string;
}

export interface LeadsResponse {
    success: boolean;
    total: number;
    page: number;
    pages: number;
    limit: number;
    stats: {
        totalLeads: number;
        newLeads: number;
        contactedLeads: number;
        resolvedLeads: number;
    };
    data: Lead[];
}

export const createLead = async (leadData: {
    fullName: string;
    email: string;
    message: string;
    isAgreed: boolean;
    source?: string;
}) => {
    const response = await apiClient.post('/leads', leadData);
    return response.data;
};

export const fetchLeads = async (params: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
}) => {
    const response = await apiClient.get<LeadsResponse>('/leads', { params });
    return response.data;
};

export const updateLeadStatus = async (id: string, status: string) => {
    const response = await apiClient.patch(`/leads/${id}`, { status });
    return response.data;
};

export const deleteLead = async (id: string) => {
    const response = await apiClient.delete(`/leads/${id}`);
    return response.data;
};
