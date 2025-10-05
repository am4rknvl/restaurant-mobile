import { apiService } from './api';
import { ENDPOINTS } from '../config/api';
import { Category, MenuItem, Addon, Variant } from '../types';

class MenuService {
  async getCategories(): Promise<Category[]> {
    return apiService.get<Category[]>(ENDPOINTS.MENU.CATEGORIES);
  }

  async createCategory(data: Partial<Category>): Promise<Category> {
    return apiService.post<Category>(ENDPOINTS.MENU.CATEGORIES, data);
  }

  async getItems(categoryId?: string): Promise<MenuItem[]> {
    const params = categoryId ? { categoryId } : {};
    return apiService.get<MenuItem[]>(ENDPOINTS.MENU.ITEMS, { params });
  }

  async createItem(data: Partial<MenuItem>): Promise<MenuItem> {
    return apiService.post<MenuItem>(ENDPOINTS.MENU.ITEMS, data);
  }

  async getAddons(): Promise<Addon[]> {
    return apiService.get<Addon[]>(ENDPOINTS.MENU.ADDONS);
  }

  async createAddon(data: Partial<Addon>): Promise<Addon> {
    return apiService.post<Addon>(ENDPOINTS.MENU.ADDONS, data);
  }

  async getVariants(itemId?: string): Promise<Variant[]> {
    const params = itemId ? { itemId } : {};
    return apiService.get<Variant[]>(ENDPOINTS.MENU.VARIANTS, { params });
  }

  async createVariant(data: Partial<Variant>): Promise<Variant> {
    return apiService.post<Variant>(ENDPOINTS.MENU.VARIANTS, data);
  }

  async updateAvailability(
    itemId: string,
    isAvailable: boolean
  ): Promise<{ message: string }> {
    return apiService.put(ENDPOINTS.MENU.AVAILABILITY(itemId), { isAvailable });
  }
}

export const menuService = new MenuService();
