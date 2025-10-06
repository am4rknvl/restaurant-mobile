// Type definitions for the application

export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  role: 'customer' | 'waiter' | 'chef' | 'admin';
  loyaltyPoints?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  order: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  preparationTime?: number;
  tags?: string[];
  variants?: Variant[];
  addons?: Addon[];
}

export interface Variant {
  id: string;
  itemId: string;
  name: string;
  price: number;
  isAvailable: boolean;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
}

export interface Table {
  id: string;
  number: string;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved';
  qrCode?: string;
  restaurantId: string;
}

export interface Session {
  id: string;
  tableId: string;
  customerId: string;
  startTime: string;
  endTime?: string;
  status: 'active' | 'closed';
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  menuItem?: MenuItem;
  quantity: number;
  price: number;
  variantId?: string;
  variant?: Variant;
  addons?: Addon[];
  specialInstructions?: string;
}

export interface Order {
  id: string;
  customerId: string;
  sessionId?: string;
  tableId?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  tip?: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: 'telebirr' | 'chapa' | 'mpesa' | 'cash';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  createdAt: string;
}

export interface Reservation {
  id: string;
  customerId: string;
  restaurantId: string;
  tableId?: string;
  date: string;
  time: string;
  partySize: number;
  status: 'pending' | 'confirmed' | 'seated' | 'cancelled' | 'completed';
  specialRequests?: string;
  createdAt: string;
}

export interface WaitlistEntry {
  id: string;
  customerId: string;
  restaurantId: string;
  partySize: number;
  position: number;
  status: 'waiting' | 'notified' | 'seated' | 'cancelled';
  estimatedWaitTime?: number;
  createdAt: string;
}

export interface LoyaltyAccount {
  id: string;
  customerId: string;
  points: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  history: LoyaltyTransaction[];
}

export interface LoyaltyTransaction {
  id: string;
  type: 'earned' | 'redeemed';
  points: number;
  description: string;
  createdAt: string;
}

export interface Favorite {
  id: string;
  customerId: string;
  menuItemId: string;
  menuItem?: MenuItem;
  createdAt: string;
}

export interface Staff {
  id: string;
  name: string;
  role: 'waiter' | 'chef' | 'manager' | 'admin';
  restaurantId: string;
  phone: string;
  email?: string;
  isActive: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  description?: string;
  address: string;
  phone: string;
  email?: string;
  imageUrl?: string;
  openingHours?: {
    [key: string]: { open: string; close: string };
  };
  isActive: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'order' | 'reservation' | 'waitlist' | 'promotion' | 'general';
  data?: any;
  isRead: boolean;
  createdAt: string;
}

export interface CartItem extends OrderItem {
  tempId: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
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
  restaurantId: string;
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

export interface PopularItemReport {
  itemId: string;
  itemName: string;
  orderCount: number;
  revenue: number;
}

export interface InventoryReportItem {
  itemId: string;
  itemName: string;
  currentStock: number;
  usedQuantity: number;
  wastedQuantity: number;
  reorderLevel: number;
  needsReorder: boolean;
}

export interface KitchenOrder extends Order {
  estimatedTime?: number;
  priority?: 'low' | 'normal' | 'high';
}

export interface StaffAssignment {
  tables: Table[];
  orders: Order[];
}
