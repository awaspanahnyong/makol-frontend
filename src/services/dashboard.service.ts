import { apiClient } from './api';
import { ApiResponse, SellerDashboardResponse } from '@/types';

export const dashboardService = {
  async getSellerDashboard(): Promise<ApiResponse<SellerDashboardResponse>> {
    const res = await apiClient.get<ApiResponse<SellerDashboardResponse>>('/api/dashboard/seller');
    return res.data;
  },
};
