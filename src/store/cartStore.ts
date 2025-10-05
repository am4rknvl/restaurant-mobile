import { create } from 'zustand';
import { CartItem, MenuItem, Addon, Variant } from '../types';

interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  addItem: (item: MenuItem, quantity: number, variant?: Variant, addons?: Addon[], specialInstructions?: string) => void;
  removeItem: (tempId: string) => void;
  updateQuantity: (tempId: string, quantity: number) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

const TAX_RATE = 0.15; // 15% tax

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  subtotal: 0,
  tax: 0,
  total: 0,

  addItem: (item, quantity, variant, addons, specialInstructions) => {
    const tempId = `${item.id}-${Date.now()}-${Math.random()}`;
    
    let price = variant ? variant.price : item.price;
    if (addons && addons.length > 0) {
      price += addons.reduce((sum, addon) => sum + addon.price, 0);
    }

    const cartItem: CartItem = {
      tempId,
      id: '',
      menuItemId: item.id,
      menuItem: item,
      quantity,
      price,
      variantId: variant?.id,
      variant,
      addons,
      specialInstructions,
    };

    set((state) => ({
      items: [...state.items, cartItem],
    }));

    get().calculateTotals();
  },

  removeItem: (tempId) => {
    set((state) => ({
      items: state.items.filter((item) => item.tempId !== tempId),
    }));
    get().calculateTotals();
  },

  updateQuantity: (tempId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(tempId);
      return;
    }

    set((state) => ({
      items: state.items.map((item) =>
        item.tempId === tempId ? { ...item, quantity } : item
      ),
    }));
    get().calculateTotals();
  },

  clearCart: () => {
    set({
      items: [],
      subtotal: 0,
      tax: 0,
      total: 0,
    });
  },

  calculateTotals: () => {
    const { items } = get();
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    set({ subtotal, tax, total });
  },
}));
