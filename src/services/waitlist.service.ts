import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { WaitlistEntry } from '../types';

export interface CreateWaitlistPayload {
  restaurantId: string;
  partySize: number;
  customerName?: string;
  customerPhone?: string;
}

class WaitlistService {
  async joinWaitlist(data: CreateWaitlistPayload): Promise<WaitlistEntry> {
    return apiService.post<WaitlistEntry>(ENDPOINTS.WAITLIST.BASE, data);
  }

  async getWaitlist(restaurantId?: string): Promise<WaitlistEntry[]> {
    const params = restaurantId ? { restaurantId } : {};
    return apiService.get<WaitlistEntry[]>(ENDPOINTS.WAITLIST.BASE, { params });
  }

  async notifyCustomer(id: string): Promise<{ message: string }> {
    return apiService.put(ENDPOINTS.WAITLIST.NOTIFY(id));
  }

  async cancelWaitlistEntry(id: string): Promise<{ message: string }> {
    return apiService.delete(`${ENDPOINTS.WAITLIST.BASE}/${id}`);
  }
}

export const waitlistService = new WaitlistService();
