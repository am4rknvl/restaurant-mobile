import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Payment } from '../types';

export interface InitializePaymentPayload {
  orderId: string;
  amount: number;
  method: 'telebirr' | 'chapa' | 'mpesa' | 'cash';
  phone?: string;
}

export interface VerifyPaymentPayload {
  transactionId: string;
  orderId: string;
}

export interface RefundPaymentPayload {
  paymentId: string;
  amount?: number;
  reason?: string;
}

export interface PartialPaymentPayload {
  orderId: string;
  amount: number;
  method: Payment['method'];
}

export interface TipPayload {
  orderId: string;
  amount: number;
  method: Payment['method'];
}

class PaymentService {
  async initializePayment(data: InitializePaymentPayload): Promise<Payment> {
    return apiService.post<Payment>(ENDPOINTS.PAYMENTS.INITIALIZE, data);
  }

  async verifyPayment(data: VerifyPaymentPayload): Promise<Payment> {
    return apiService.post<Payment>(ENDPOINTS.PAYMENTS.VERIFY, data);
  }

  async refundPayment(data: RefundPaymentPayload): Promise<Payment> {
    return apiService.post<Payment>(ENDPOINTS.PAYMENTS.REFUND, data);
  }

  async partialPayment(data: PartialPaymentPayload): Promise<Payment> {
    return apiService.post<Payment>(ENDPOINTS.PAYMENTS.PARTIAL, data);
  }

  async addTip(data: TipPayload): Promise<Payment> {
    return apiService.post<Payment>(ENDPOINTS.PAYMENTS.TIP, data);
  }

  async getPaymentStatus(orderId: string): Promise<Payment> {
    return apiService.get<Payment>(ENDPOINTS.PAYMENTS.STATUS(orderId));
  }
}

export const paymentService = new PaymentService();
