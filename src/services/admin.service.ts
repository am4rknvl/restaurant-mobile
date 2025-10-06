import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Restaurant } from '../types';

export interface CreateRestaurantPayload {
  name: string;
  description?: string;
  address: string;
  phone: string;
  email?: string;
  imageUrl?: string;
  openingHours?: {
    [key: string]: { open: string; close: string };
  };
}

export interface UpdateRestaurantPayload extends Partial<CreateRestaurantPayload> {
  isActive?: boolean;
}

export interface SalesReportParams {
  startDate?: string;
  endDate?: string;
  restaurantId?: string;
}

export interface SalesReport {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  revenueByDay: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
  revenueByPaymentMethod: Array<{
    method: string;
    revenue: number;
    count: number;
  }>;
}

export interface PopularItemsReport {
  items: Array<{
    itemId: string;
    itemName: string;
    orderCount: number;
    revenue: number;
  }>;
}

export interface InventoryReport {
  items: Array<{
    itemId: string;
    itemName: string;
    currentStock: number;
    usedQuantity: number;
    wastedQuantity: number;
    reorderLevel: number;
    needsReorder: boolean;
  }>;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  reorderLevel: number;
  unitCost: number;
  supplier?: string;
  lastRestocked?: string;
}

export interface CreateInventoryPayload {
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  reorderLevel: number;
  unitCost: number;
  supplier?: string;
}

export interface UpdateInventoryPayload extends Partial<CreateInventoryPayload> {}

class AdminService {
  // Restaurant Management
  async getRestaurants(): Promise<Restaurant[]> {
    return apiService.get<Restaurant[]>(ENDPOINTS.ADMIN.RESTAURANTS);
  }

  async createRestaurant(data: CreateRestaurantPayload): Promise<Restaurant> {
    return apiService.post<Restaurant>(ENDPOINTS.ADMIN.RESTAURANTS, data);
  }

  async getRestaurantById(id: string): Promise<Restaurant> {
    return apiService.get<Restaurant>(ENDPOINTS.ADMIN.RESTAURANT_BY_ID(id));
  }

  async updateRestaurant(id: string, data: UpdateRestaurantPayload): Promise<Restaurant> {
    return apiService.put<Restaurant>(ENDPOINTS.ADMIN.RESTAURANT_BY_ID(id), data);
  }

  async deleteRestaurant(id: string): Promise<{ message: string }> {
    return apiService.delete(ENDPOINTS.ADMIN.RESTAURANT_BY_ID(id));
  }

  // Reports
  async getSalesReport(params?: SalesReportParams): Promise<SalesReport> {
    return apiService.get<SalesReport>(ENDPOINTS.ADMIN.REPORTS_SALES, { params });
  }

  async getPopularItemsReport(params?: { restaurantId?: string }): Promise<PopularItemsReport> {
    return apiService.get<PopularItemsReport>(ENDPOINTS.ADMIN.REPORTS_POPULAR, { params });
  }

  async getInventoryReport(params?: { restaurantId?: string }): Promise<InventoryReport> {
    return apiService.get<InventoryReport>(ENDPOINTS.ADMIN.REPORTS_INVENTORY, { params });
  }

  // Inventory Management
  async getInventory(): Promise<InventoryItem[]> {
    return apiService.get<InventoryItem[]>(ENDPOINTS.ADMIN.INVENTORY);
  }

  async createInventoryItem(data: CreateInventoryPayload): Promise<InventoryItem> {
    return apiService.post<InventoryItem>(ENDPOINTS.ADMIN.INVENTORY, data);
  }

  async updateInventoryItem(id: string, data: UpdateInventoryPayload): Promise<InventoryItem> {
    return apiService.put<InventoryItem>(ENDPOINTS.ADMIN.INVENTORY_BY_ID(id), data);
  }

  async deleteInventoryItem(id: string): Promise<{ message: string }> {
    return apiService.delete(ENDPOINTS.ADMIN.INVENTORY_BY_ID(id));
  }
}

export const adminService = new AdminService();
