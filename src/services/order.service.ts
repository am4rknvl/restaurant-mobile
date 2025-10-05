import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Order, OrderItem } from '../types';

export interface CreateOrderPayload {
  sessionId?: string;
  tableId?: string;
  items: Omit<OrderItem, 'id'>[];
  specialInstructions?: string;
}

export interface UpdateOrderStatusPayload {
  status: Order['status'];
}

class OrderService {
  async createOrder(data: CreateOrderPayload): Promise<Order> {
    return apiService.post<Order>(ENDPOINTS.ORDERS.BASE, data);
  }

  async getOrders(): Promise<Order[]> {
    return apiService.get<Order[]>(ENDPOINTS.ORDERS.BASE);
  }

  async getOrderById(orderId: string): Promise<Order> {
    return apiService.get<Order>(ENDPOINTS.ORDERS.BY_ID(orderId));
  }

  async updateOrderStatus(
    orderId: string,
    data: UpdateOrderStatusPayload
  ): Promise<Order> {
    return apiService.put<Order>(ENDPOINTS.ORDERS.STATUS(orderId), data);
  }

  async reorder(orderId: string): Promise<Order> {
    return apiService.post<Order>(ENDPOINTS.ORDERS.REORDER(orderId));
  }

  async syncOrder(orderId: string): Promise<Order> {
    return apiService.get<Order>(ENDPOINTS.ORDERS.SYNC(orderId));
  }

  async getCustomerOrders(customerId: string): Promise<Order[]> {
    return apiService.get<Order[]>(ENDPOINTS.ORDERS.BY_CUSTOMER(customerId));
  }
}

export const orderService = new OrderService();
