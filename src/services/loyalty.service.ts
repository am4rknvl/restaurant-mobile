import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { LoyaltyAccount, Favorite, MenuItem } from '../types';

export interface RedeemPointsPayload {
  points: number;
  orderId?: string;
}

class LoyaltyService {
  // Loyalty
  async getLoyaltyAccount(): Promise<LoyaltyAccount> {
    return apiService.get<LoyaltyAccount>(ENDPOINTS.LOYALTY.BASE);
  }

  async redeemPoints(data: RedeemPointsPayload): Promise<LoyaltyAccount> {
    return apiService.post<LoyaltyAccount>(ENDPOINTS.LOYALTY.REDEEM, data);
  }

  // Favorites
  async getFavorites(): Promise<Favorite[]> {
    return apiService.get<Favorite[]>(ENDPOINTS.FAVORITES.BASE);
  }

  async addFavorite(menuItemId: string): Promise<Favorite> {
    return apiService.post<Favorite>(ENDPOINTS.FAVORITES.BASE, { menuItemId });
  }

  async removeFavorite(itemId: string): Promise<{ message: string }> {
    return apiService.delete(ENDPOINTS.FAVORITES.BY_ID(itemId));
  }
}

export const loyaltyService = new LoyaltyService();
