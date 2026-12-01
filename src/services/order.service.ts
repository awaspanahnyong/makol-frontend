import { apiClient } from './api';
import { ApiResponse, Order, OrderStatus, SimulatePayRequest } from '@/types';

export interface GetOrdersParams {
  page?: number;
  limit?: number;
  status?: OrderStatus;
}

export const orderService = {
  async checkout(): Promise<ApiResponse<Order>> {
    const res = await apiClient.post<ApiResponse<Order>>('/api/ecommerce/orders');
    return res.data;
  },

  async getMyOrders(params?: GetOrdersParams): Promise<ApiResponse<Order[]>> {
    const res = await apiClient.get<ApiResponse<Order[]>>('/api/ecommerce/orders', {
      params,
    });
    return res.data;
  },

  async getOrderById(id: string): Promise<ApiResponse<Order>> {
    const res = await apiClient.get<ApiResponse<Order>>(`/api/ecommerce/orders/${id}`);
    return res.data;
  },

  async simulatePayment(id: string, simulate: 'success' | 'failure' = 'success'): Promise<ApiResponse<Order>> {
    const payload: SimulatePayRequest = { simulate };
    const res = await apiClient.post<ApiResponse<Order>>(`/api/ecommerce/orders/${id}/pay`, payload);
    return res.data;
  },
};
