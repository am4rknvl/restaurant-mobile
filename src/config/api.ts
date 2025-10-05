// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080/api/v1', // Update with your server URL
  WS_URL: 'ws://localhost:8080/api/v1/ws', // WebSocket URL
  TIMEOUT: 30000,
};

export const ENDPOINTS = {
  // Auth
  AUTH: {
    REQUEST_OTP: '/auth/request-otp',
    VERIFY_OTP: '/auth/verify-otp',
    SIGNUP: '/auth/signup',
    SIGNIN: '/auth/signin',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  // Menu
  MENU: {
    CATEGORIES: '/menu/categories',
    ITEMS: '/menu/items',
    ADDONS: '/menu/addons',
    VARIANTS: '/menu/variants',
    AVAILABILITY: (itemId: string) => `/menu/availability/${itemId}`,
  },
  // Tables
  TABLES: {
    BASE: '/tables',
    BY_ID: (tableId: string) => `/tables/${tableId}`,
    START_SESSION: (tableId: string) => `/tables/${tableId}/session/start`,
    CLOSE_SESSION: (tableId: string) => `/tables/${tableId}/session/close`,
  },
  // Orders
  ORDERS: {
    BASE: '/orders',
    BY_ID: (orderId: string) => `/orders/${orderId}`,
    STATUS: (orderId: string) => `/orders/${orderId}/status`,
    REORDER: (orderId: string) => `/orders/${orderId}/reorder`,
    SYNC: (orderId: string) => `/orders/${orderId}/sync`,
    BY_CUSTOMER: (customerId: string) => `/orders/customer/${customerId}`,
  },
  // Payments
  PAYMENTS: {
    INITIALIZE: '/payments/initialize',
    VERIFY: '/payments/verify',
    REFUND: '/payments/refund',
    PARTIAL: '/payments/partial',
    TIP: '/payments/tip',
    STATUS: (orderId: string) => `/payments/${orderId}/status`,
  },
  // Reservations
  RESERVATIONS: {
    BASE: '/reservations',
    CANCEL: (id: string) => `/reservations/${id}/cancel`,
  },
  // Waitlist
  WAITLIST: {
    BASE: '/waitlist',
    NOTIFY: (id: string) => `/waitlist/${id}/notify`,
  },
  // Loyalty
  LOYALTY: {
    BASE: '/loyalty',
    REDEEM: '/loyalty/redeem',
  },
  // Favorites
  FAVORITES: {
    BASE: '/favorites',
    BY_ID: (itemId: string) => `/favorites/${itemId}`,
  },
  // Staff
  STAFF: {
    BASE: '/staff',
    BY_ID: (id: string) => `/staff/${id}`,
    ROLE: (id: string) => `/staff/${id}/role`,
    ASSIGNMENTS: (id: string) => `/staff/${id}/assignments`,
    ASSIGN_TABLE: (restaurantId: string, tableId: string) => 
      `/staff/${restaurantId}/tables/${tableId}/assign`,
    TABLE_STATE: (restaurantId: string, tableId: string) => 
      `/staff/${restaurantId}/tables/${tableId}/state`,
    ORDER_STATUS: (restaurantId: string, orderId: string) => 
      `/staff/${restaurantId}/orders/${orderId}/status`,
    ORDER_TIP: (restaurantId: string, orderId: string) => 
      `/staff/${restaurantId}/orders/${orderId}/tip`,
  },
  // Kitchen
  KITCHEN: {
    ORDERS: '/kitchen/orders',
    ORDER_STATUS: (id: string) => `/kitchen/orders/${id}/status`,
  },
  // Admin
  ADMIN: {
    RESTAURANTS: '/admin/restaurants',
    RESTAURANT_BY_ID: (id: string) => `/admin/restaurants/${id}`,
    REPORTS_SALES: '/admin/reports/sales',
    REPORTS_POPULAR: '/admin/reports/popular-items',
    REPORTS_INVENTORY: '/admin/reports/inventory',
    INVENTORY: '/admin/inventory',
    INVENTORY_BY_ID: (id: string) => `/admin/inventory/${id}`,
  },
  // Notifications
  NOTIFICATIONS: {
    SUBSCRIBE: '/notifications/subscribe',
  },
  // WebSockets
  WS: {
    ORDERS: '/ws/orders',
    MENU: '/ws/menu',
    WAITLIST: '/ws/waitlist',
  },
};
