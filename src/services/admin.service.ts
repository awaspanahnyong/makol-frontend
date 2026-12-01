import { apiClient } from './api';
import {
  AdminUpdateOrderStatusRequest,
  AdminUpdateUserRequest,
  ApiResponse,
  Order,
  OrderStatus,
  User,
} from '@/types';

export interface AdminGetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface AdminGetOrdersParams {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  buyer_id?: string;
}

export const adminService = {
  async getUsers(params?: AdminGetUsersParams): Promise<ApiResponse<User[]>> {
    const res = await apiClient.get<ApiResponse<User[]>>('/api/admin/users', { params });
    return res.data;
  },

  async getUserById(id: string): Promise<ApiResponse<User>> {
    const res = await apiClient.get<ApiResponse<User>>(`/api/admin/users/${id}`);
    return res.data;
  },

  async updateUser(id: string, data: AdminUpdateUserRequest): Promise<ApiResponse<User>> {
    const res = await apiClient.put<ApiResponse<User>>(`/api/admin/users/${id}`, data);
    return res.data;
  },

  async deactivateUser(id: string): Promise<ApiResponse<{ message: string }>> {
    const res = await apiClient.delete<ApiResponse<{ message: string }>>(`/api/admin/users/${id}`);
    return res.data;
  },

  async getOrders(params?: AdminGetOrdersParams): Promise<ApiResponse<Order[]>> {
    const res = await apiClient.get<ApiResponse<Order[]>>('/api/admin/orders', { params });
    return res.data;
  },

  async updateOrderStatus(id: string, status: OrderStatus): Promise<ApiResponse<Order>> {
    const payload: AdminUpdateOrderStatusRequest = { status };
    const res = await apiClient.put<ApiResponse<Order>>(`/api/admin/orders/${id}/status`, payload);
    return res.data;
  },

  async deleteProduct(id: string): Promise<ApiResponse<{ message: string }>> {
    const res = await apiClient.delete<ApiResponse<{ message: string }>>(`/api/admin/products/${id}`);
    return res.data;
  },
};
