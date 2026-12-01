import { apiClient } from './api';
import { ApiResponse, PricingType, RentalItem, RentalItemCreateRequest, RentalItemUpdateRequest } from '@/types';

export interface GetRentalParams {
  search?: string;
  pricing_type?: PricingType;
  page?: number;
  limit?: number;
  sortBy?: 'created_at' | 'price_per_day' | 'name' | string;
  sortOrder?: 'asc' | 'desc';
}

export const rentalService = {
  async getRentalItems(params?: GetRentalParams): Promise<ApiResponse<RentalItem[]>> {
    const res = await apiClient.get<ApiResponse<RentalItem[]>>('/api/rental/items', {
      params,
    });
    return res.data;
  },

  async getRentalItemById(id: string): Promise<ApiResponse<RentalItem>> {
    const res = await apiClient.get<ApiResponse<RentalItem>>(`/api/rental/items/${id}`);
    return res.data;
  },

  async createRentalItem(data: RentalItemCreateRequest): Promise<ApiResponse<RentalItem>> {
    const res = await apiClient.post<ApiResponse<RentalItem>>('/api/rental/items', data);
    return res.data;
  },

  async updateRentalItem(id: string, data: RentalItemUpdateRequest): Promise<ApiResponse<RentalItem>> {
    const res = await apiClient.put<ApiResponse<RentalItem>>(`/api/rental/items/${id}`, data);
    return res.data;
  },

  async deleteRentalItem(id: string): Promise<ApiResponse<{ message?: string }>> {
    const res = await apiClient.delete<ApiResponse<{ message?: string }>>(`/api/rental/items/${id}`);
    return res.data;
  },
};
