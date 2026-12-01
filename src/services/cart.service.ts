import { apiClient } from './api';
import { AddToCartRequest, ApiResponse, Cart, UpdateCartItemRequest } from '@/types';

export const cartService = {
  async getCart(): Promise<ApiResponse<Cart>> {
    const res = await apiClient.get<ApiResponse<Cart>>('/api/ecommerce/cart');
    return res.data;
  },

  async addToCart(data: AddToCartRequest): Promise<ApiResponse<Cart>> {
    const res = await apiClient.post<ApiResponse<Cart>>('/api/ecommerce/cart/items', data);
    return res.data;
  },

  async updateCartItem(productIdOrRentalId: string, quantity: number): Promise<ApiResponse<Cart>> {
    const payload: UpdateCartItemRequest = { quantity };
    const res = await apiClient.put<ApiResponse<Cart>>(
      `/api/ecommerce/cart/items/${productIdOrRentalId}`,
      payload
    );
    return res.data;
  },

  async removeCartItem(productIdOrRentalId: string): Promise<ApiResponse<Cart>> {
    const res = await apiClient.delete<ApiResponse<Cart>>(
      `/api/ecommerce/cart/items/${productIdOrRentalId}`
    );
    return res.data;
  },

  async clearCart(): Promise<ApiResponse<Cart>> {
    const res = await apiClient.delete<ApiResponse<Cart>>('/api/ecommerce/cart');
    return res.data;
  },
};
