import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Staff, Table, Order } from '../types';

export interface CreateStaffPayload {
  name: string;
  phone: string;
  email?: string;
  role: 'waiter' | 'chef' | 'manager';
  restaurantId: string;
}

export interface UpdateStaffRolePayload {
  role: 'waiter' | 'chef' | 'manager' | 'admin';
}

export interface AssignTablePayload {
  staffId: string;
}

export interface UpdateTableStatePayload {
  state: 'available' | 'occupied' | 'reserved';
}

export interface UpdateOrderStatusPayload {
  status: Order['status'];
}

export interface AddTipPayload {
  amount: number;
  staffId: string;
}

export interface StaffAssignment {
  tables: Table[];
  orders: Order[];
}

class StaffService {
  // Staff Management
  async getAllStaff(): Promise<Staff[]> {
    return apiService.get<Staff[]>(ENDPOINTS.STAFF.BASE);
  }

  async createStaff(data: CreateStaffPayload): Promise<Staff> {
    return apiService.post<Staff>(ENDPOINTS.STAFF.BASE, data);
  }

  async updateStaffRole(staffId: string, data: UpdateStaffRolePayload): Promise<Staff> {
    return apiService.put<Staff>(ENDPOINTS.STAFF.ROLE(staffId), data);
  }

  async getStaffAssignments(staffId: string): Promise<StaffAssignment> {
    return apiService.get<StaffAssignment>(ENDPOINTS.STAFF.ASSIGNMENTS(staffId));
  }

  // Table Management
  async assignTableToStaff(
    restaurantId: string,
    tableId: string,
    data: AssignTablePayload
  ): Promise<{ message: string }> {
    return apiService.put(
      ENDPOINTS.STAFF.ASSIGN_TABLE(restaurantId, tableId),
      data
    );
  }

  async updateTableState(
    restaurantId: string,
    tableId: string,
    data: UpdateTableStatePayload
  ): Promise<Table> {
    return apiService.put<Table>(
      ENDPOINTS.STAFF.TABLE_STATE(restaurantId, tableId),
      data
    );
  }

  // Order Management
  async updateOrderStatus(
    restaurantId: string,
    orderId: string,
    data: UpdateOrderStatusPayload
  ): Promise<Order> {
    return apiService.put<Order>(
      ENDPOINTS.STAFF.ORDER_STATUS(restaurantId, orderId),
      data
    );
  }

  async addTipToOrder(
    restaurantId: string,
    orderId: string,
    data: AddTipPayload
  ): Promise<Order> {
    return apiService.post<Order>(
      ENDPOINTS.STAFF.ORDER_TIP(restaurantId, orderId),
      data
    );
  }
}

export const staffService = new StaffService();
