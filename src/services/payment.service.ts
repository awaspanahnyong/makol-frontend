import { apiClient } from './api';
import { MidtransCreatePaymentData, MidtransCreatePaymentRequest, ApiResponse } from '@/types';

export const paymentService = {
  async createMidtransPayment(data: MidtransCreatePaymentRequest): Promise<ApiResponse<MidtransCreatePaymentData>> {
    const res = await apiClient.post<ApiResponse<MidtransCreatePaymentData>>(
      '/api/payments/midtrans/create',
      data
    );
    return res.data;
  },
};
