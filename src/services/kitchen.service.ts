import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Order } from '../types';

export interface UpdateKitchenOrderStatusPayload {
  status: 'preparing' | 'ready' | 'served';
}

export interface KitchenOrder extends Order {
  estimatedTime?: number;
  priority?: 'low' | 'normal' | 'high';
}

class KitchenService {
  async getActiveOrders(): Promise<KitchenOrder[]> {
    return apiService.get<KitchenOrder[]>(ENDPOINTS.KITCHEN.ORDERS);
  }

  async updateOrderStatus(
    orderId: string,
    data: UpdateKitchenOrderStatusPayload
  ): Promise<KitchenOrder> {
    return apiService.put<KitchenOrder>(
      ENDPOINTS.KITCHEN.ORDER_STATUS(orderId),
      data
    );
  }
}

export const kitchenService = new KitchenService();
