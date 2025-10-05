import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Table, Session } from '../types';

export interface StartSessionPayload {
  customerId: string;
}

class TableService {
  async getTables(): Promise<Table[]> {
    return apiService.get<Table[]>(ENDPOINTS.TABLES.BASE);
  }

  async createTable(data: Partial<Table>): Promise<Table> {
    return apiService.post<Table>(ENDPOINTS.TABLES.BASE, data);
  }

  async getTableById(tableId: string): Promise<Table> {
    return apiService.get<Table>(ENDPOINTS.TABLES.BY_ID(tableId));
  }

  async startSession(tableId: string, data: StartSessionPayload): Promise<Session> {
    return apiService.post<Session>(ENDPOINTS.TABLES.START_SESSION(tableId), data);
  }

  async closeSession(tableId: string): Promise<{ message: string }> {
    return apiService.post(ENDPOINTS.TABLES.CLOSE_SESSION(tableId));
  }
}

export const tableService = new TableService();
