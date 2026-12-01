import { apiClient } from './api';
import { ApiResponse, Product, ProductCategory, ProductCreateRequest, ProductUpdateRequest } from '@/types';

export interface GetProductsParams {
  category?: ProductCategory;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: 'created_at' | 'price' | 'name' | string;
  sortOrder?: 'asc' | 'desc';
}

export const productService = {
  async getProducts(params?: GetProductsParams): Promise<ApiResponse<Product[]>> {
    const res = await apiClient.get<ApiResponse<Product[]>>('/api/ecommerce/products', {
      params,
    });
    return res.data;
  },

  async getProductById(id: string): Promise<ApiResponse<Product>> {
    const res = await apiClient.get<ApiResponse<Product>>(`/api/ecommerce/products/${id}`);
    return res.data;
  },

  async createProduct(data: ProductCreateRequest): Promise<ApiResponse<Product>> {
    const res = await apiClient.post<ApiResponse<Product>>('/api/ecommerce/products', data);
    return res.data;
  },

  async updateProduct(id: string, data: ProductUpdateRequest): Promise<ApiResponse<Product>> {
    const res = await apiClient.put<ApiResponse<Product>>(`/api/ecommerce/products/${id}`, data);
    return res.data;
  },

  async deleteProduct(id: string): Promise<ApiResponse<{ message?: string }>> {
    const res = await apiClient.delete<ApiResponse<{ message?: string }>>(`/api/ecommerce/products/${id}`);
    return res.data;
  },
};
