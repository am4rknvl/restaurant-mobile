import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { kitchenService } from '../../services/kitchen.service';
import { KitchenOrder } from '../../types';

type KitchenDashboardScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function KitchenDashboardScreen({ navigation }: KitchenDashboardScreenProps) {
  const [orders, setOrders] = useState<KitchenOrder[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
    // Set up polling for real-time updates
    const interval = setInterval(loadOrders, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadOrders = async () => {
    try {
      const data = await kitchenService.getActiveOrders();
      setOrders(data);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const handleUpdateStatus = async (
    orderId: string,
    status: 'preparing' | 'ready' | 'served'
  ) => {
    try {
      await kitchenService.updateOrderStatus(orderId, { status });
      loadOrders();
      Alert.alert('Success', `Order marked as ${status}`);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to update order');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
      case 'confirmed':
        return '#FFA500';
      case 'preparing':
        return '#2196F3';
      case 'ready':
        return '#4CAF50';
      default:
        return '#999';
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high':
        return '#F44336';
      case 'normal':
        return '#FFA500';
      case 'low':
        return '#4CAF50';
      default:
        return '#999';
    }
  };

  const filterOrdersByStatus = (status: string) => {
    return orders.filter((order) => order.status === status);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  const pendingOrders = filterOrdersByStatus('pending').concat(
    filterOrdersByStatus('confirmed')
  );
  const preparingOrders = filterOrdersByStatus('preparing');
  const readyOrders = filterOrdersByStatus('ready');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kitchen Dashboard</Text>
        <TouchableOpacity onPress={handleRefresh}>
          <Ionicons name="refresh" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Pending Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Orders</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{pendingOrders.length}</Text>
            </View>
          </View>
          {pendingOrders.length > 0 ? (
            pendingOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderId}>Order #{order.id.slice(0, 8)}</Text>
                    <Text style={styles.orderTable}>
                      {order.tableId ? `Table ${order.tableId}` : 'Takeout'}
                    </Text>
                  </View>
                  {order.priority && (
                    <View
                      style={[
                        styles.priorityBadge,
                        { backgroundColor: getPriorityColor(order.priority) },
                      ]}
                    >
                      <Text style={styles.priorityText}>{order.priority}</Text>
                    </View>
                  )}
                </View>

                <View style={styles.itemsList}>
                  {order.items.map((item, index) => (
                    <View key={index} style={styles.item}>
                      <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                      <Text style={styles.itemName}>{item.menuItem?.name || 'Item'}</Text>
                      {item.specialInstructions && (
                        <Text style={styles.itemNotes}>Note: {item.specialInstructions}</Text>
                      )}
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: '#2196F3' }]}
                  onPress={() => handleUpdateStatus(order.id, 'preparing')}
                >
                  <Text style={styles.actionButtonText}>Start Preparing</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No new orders</Text>
          )}
        </View>

        {/* Preparing Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>In Progress</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{preparingOrders.length}</Text>
            </View>
          </View>
          {preparingOrders.length > 0 ? (
            preparingOrders.map((order) => (
              <View key={order.id} style={[styles.orderCard, styles.preparingCard]}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderId}>Order #{order.id.slice(0, 8)}</Text>
                    <Text style={styles.orderTable}>
                      {order.tableId ? `Table ${order.tableId}` : 'Takeout'}
                    </Text>
                  </View>
                  {order.estimatedTime && (
                    <View style={styles.timeContainer}>
                      <Ionicons name="time-outline" size={16} color="#666" />
                      <Text style={styles.timeText}>{order.estimatedTime} min</Text>
                    </View>
                  )}
                </View>

                <View style={styles.itemsList}>
                  {order.items.map((item, index) => (
                    <View key={index} style={styles.item}>
                      <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                      <Text style={styles.itemName}>{item.menuItem?.name || 'Item'}</Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                  onPress={() => handleUpdateStatus(order.id, 'ready')}
                >
                  <Text style={styles.actionButtonText}>Mark Ready</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No orders in progress</Text>
          )}
        </View>

        {/* Ready Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ready for Pickup</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{readyOrders.length}</Text>
            </View>
          </View>
          {readyOrders.length > 0 ? (
            readyOrders.map((order) => (
              <View key={order.id} style={[styles.orderCard, styles.readyCard]}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderId}>Order #{order.id.slice(0, 8)}</Text>
                    <Text style={styles.orderTable}>
                      {order.tableId ? `Table ${order.tableId}` : 'Takeout'}
                    </Text>
                  </View>
                  <Ionicons name="checkmark-circle" size={32} color="#4CAF50" />
                </View>

                <View style={styles.itemsList}>
                  {order.items.map((item, index) => (
                    <View key={index} style={styles.item}>
                      <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                      <Text style={styles.itemName}>{item.menuItem?.name || 'Item'}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No orders ready</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 10,
  },
  badge: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  orderCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  preparingCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  readyCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  orderTable: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 14,
    color: '#666',
  },
  itemsList: {
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemQuantity: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
    marginRight: 8,
    minWidth: 30,
  },
  itemName: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  itemNotes: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    marginLeft: 38,
  },
  actionButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
});
