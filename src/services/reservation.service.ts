import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Reservation, WaitlistEntry } from '../types';

export interface CreateReservationPayload {
  restaurantId: string;
  tableId?: string;
  date: string;
  time: string;
  partySize: number;
  specialRequests?: string;
}

export interface CreateWaitlistPayload {
  restaurantId: string;
  partySize: number;
}

class ReservationService {
  // Reservations
  async createReservation(data: CreateReservationPayload): Promise<Reservation> {
    return apiService.post<Reservation>(ENDPOINTS.RESERVATIONS.BASE, data);
  }

  async getReservations(): Promise<Reservation[]> {
    return apiService.get<Reservation[]>(ENDPOINTS.RESERVATIONS.BASE);
  }

  async cancelReservation(id: string): Promise<Reservation> {
    return apiService.put<Reservation>(ENDPOINTS.RESERVATIONS.CANCEL(id));
  }

  // Waitlist
  async joinWaitlist(data: CreateWaitlistPayload): Promise<WaitlistEntry> {
    return apiService.post<WaitlistEntry>(ENDPOINTS.WAITLIST.BASE, data);
  }

  async getWaitlist(): Promise<WaitlistEntry[]> {
    return apiService.get<WaitlistEntry[]>(ENDPOINTS.WAITLIST.BASE);
  }

  async notifyWaitlistCustomer(id: string): Promise<{ message: string }> {
    return apiService.put(ENDPOINTS.WAITLIST.NOTIFY(id));
  }
}

export const reservationService = new ReservationService();
