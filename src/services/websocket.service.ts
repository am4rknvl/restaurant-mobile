import { API_CONFIG } from '../config/api';
import * as SecureStore from 'expo-secure-store';

type MessageHandler = (data: any) => void;

class WebSocketService {
  private connections: Map<string, WebSocket> = new Map();
  private handlers: Map<string, Set<MessageHandler>> = new Map();
  private reconnectAttempts: Map<string, number> = new Map();
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;

  async connect(endpoint: string): Promise<void> {
    if (this.connections.has(endpoint)) {
      return;
    }

    const token = await SecureStore.getItemAsync('accessToken');
    const wsUrl = `${API_CONFIG.WS_URL}${endpoint}${token ? `?token=${token}` : ''}`;

    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log(`WebSocket connected: ${endpoint}`);
      this.reconnectAttempts.set(endpoint, 0);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.notifyHandlers(endpoint, data);
      } catch (error) {
        console.error('WebSocket message parse error:', error);
      }
    };

    ws.onerror = (error) => {
      console.error(`WebSocket error on ${endpoint}:`, error);
    };

    ws.onclose = () => {
      console.log(`WebSocket closed: ${endpoint}`);
      this.connections.delete(endpoint);
      this.attemptReconnect(endpoint);
    };

    this.connections.set(endpoint, ws);
  }

  disconnect(endpoint: string): void {
    const ws = this.connections.get(endpoint);
    if (ws) {
      ws.close();
      this.connections.delete(endpoint);
      this.handlers.delete(endpoint);
      this.reconnectAttempts.delete(endpoint);
    }
  }

  disconnectAll(): void {
    this.connections.forEach((ws, endpoint) => {
      ws.close();
    });
    this.connections.clear();
    this.handlers.clear();
    this.reconnectAttempts.clear();
  }

  subscribe(endpoint: string, handler: MessageHandler): () => void {
    if (!this.handlers.has(endpoint)) {
      this.handlers.set(endpoint, new Set());
    }
    this.handlers.get(endpoint)!.add(handler);

    // Auto-connect if not already connected
    if (!this.connections.has(endpoint)) {
      this.connect(endpoint);
    }

    // Return unsubscribe function
    return () => {
      const handlers = this.handlers.get(endpoint);
      if (handlers) {
        handlers.delete(handler);
        if (handlers.size === 0) {
          this.disconnect(endpoint);
        }
      }
    };
  }

  send(endpoint: string, data: any): void {
    const ws = this.connections.get(endpoint);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(data));
    } else {
      console.warn(`WebSocket not connected: ${endpoint}`);
    }
  }

  private notifyHandlers(endpoint: string, data: any): void {
    const handlers = this.handlers.get(endpoint);
    if (handlers) {
      handlers.forEach((handler) => {
        try {
          handler(data);
        } catch (error) {
          console.error('Handler error:', error);
        }
      });
    }
  }

  private attemptReconnect(endpoint: string): void {
    const attempts = this.reconnectAttempts.get(endpoint) || 0;
    
    if (attempts < this.maxReconnectAttempts) {
      this.reconnectAttempts.set(endpoint, attempts + 1);
      
      setTimeout(() => {
        console.log(`Reconnecting to ${endpoint} (attempt ${attempts + 1})`);
        this.connect(endpoint);
      }, this.reconnectDelay * (attempts + 1));
    } else {
      console.error(`Max reconnect attempts reached for ${endpoint}`);
    }
  }
}

export const wsService = new WebSocketService();
