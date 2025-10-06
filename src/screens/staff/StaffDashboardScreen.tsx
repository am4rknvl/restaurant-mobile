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
import { staffService } from '../../services/staff.service';
import { useAuthStore } from '../../store/authStore';
import { Table, Order } from '../../types';

type StaffDashboardScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function StaffDashboardScreen({ navigation }: StaffDashboardScreenProps) {
  const { user } = useAuthStore();
  const [assignments, setAssignments] = useState<{
    tables: Table[];
    orders: Order[];
  } | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    if (!user?.id) return;

    try {
      const data = await staffService.getStaffAssignments(user.id);
      setAssignments(data);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to load assignments');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadAssignments();
  };

  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    if (!user?.restaurantId) return;

    try {
      await staffService.updateOrderStatus(user.restaurantId, orderId, { status });
      loadAssignments();
      Alert.alert('Success', 'Order status updated');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to update order');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#FFA500';
      case 'confirmed':
        return '#4CAF50';
      case 'preparing':
        return '#2196F3';
      case 'ready':
        return '#9C27B0';
      case 'served':
        return '#00BCD4';
      case 'completed':
        return '#4CAF50';
      case 'cancelled':
        return '#F44336';
      default:
        return '#999';
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Staff Dashboard</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle-outline" size={28} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Assigned Tables */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Tables</Text>
          {assignments?.tables && assignments.tables.length > 0 ? (
            assignments.tables.map((table) => (
              <TouchableOpacity
                key={table.id}
                style={styles.tableCard}
                onPress={() => navigation.navigate('TableDetails', { tableId: table.id })}
              >
                <View style={styles.tableHeader}>
                  <Text style={styles.tableName}>Table {table.number}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(table.status) }]}>
                    <Text style={styles.statusText}>{table.status}</Text>
                  </View>
                </View>
                <Text style={styles.tableCapacity}>Capacity: {table.capacity} guests</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.emptyText}>No tables assigned</Text>
          )}
        </View>

        {/* Active Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Orders</Text>
          {assignments?.orders && assignments.orders.length > 0 ? (
            assignments.orders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>Order #{order.id.slice(0, 8)}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                    <Text style={styles.statusText}>{order.status}</Text>
                  </View>
                </View>

                <Text style={styles.orderTable}>
                  {order.tableId ? `Table ${order.tableId}` : 'Takeout'}
                </Text>
                <Text style={styles.orderTotal}>Total: ${order.total.toFixed(2)}</Text>

                <View style={styles.orderActions}>
                  {order.status === 'pending' && (
                    <TouchableOpacity
                      style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                      onPress={() => handleUpdateOrderStatus(order.id, 'confirmed')}
                    >
                      <Text style={styles.actionButtonText}>Confirm</Text>
                    </TouchableOpacity>
                  )}
                  {order.status === 'ready' && (
                    <TouchableOpacity
                      style={[styles.actionButton, { backgroundColor: '#00BCD4' }]}
                      onPress={() => handleUpdateOrderStatus(order.id, 'served')}
                    >
                      <Text style={styles.actionButtonText}>Mark Served</Text>
                    </TouchableOpacity>
                  )}
                  {order.status === 'served' && (
                    <TouchableOpacity
                      style={[styles.actionButton, { backgroundColor: '#9C27B0' }]}
                      onPress={() => navigation.navigate('Payment', { orderId: order.id })}
                    >
                      <Text style={styles.actionButtonText}>Process Payment</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No active orders</Text>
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  tableCard: {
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
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tableName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  tableCapacity: {
    fontSize: 14,
    color: '#666',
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  orderTable: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B35',
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  orderActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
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
