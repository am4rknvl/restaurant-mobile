import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Order } from '../types';

interface OrderStatusTrackerProps {
  status: Order['status'];
}

const statusSteps = [
  { key: 'pending', label: 'Pending', icon: 'time-outline' },
  { key: 'confirmed', label: 'Confirmed', icon: 'checkmark-circle-outline' },
  { key: 'preparing', label: 'Preparing', icon: 'restaurant-outline' },
  { key: 'ready', label: 'Ready', icon: 'checkmark-done-outline' },
  { key: 'served', label: 'Served', icon: 'happy-outline' },
];

export default function OrderStatusTracker({ status }: OrderStatusTrackerProps) {
  const currentIndex = statusSteps.findIndex((step) => step.key === status);

  return (
    <View style={styles.container}>
      {statusSteps.map((step, index) => {
        const isActive = index <= currentIndex;
        const isLast = index === statusSteps.length - 1;

        return (
          <View key={step.key} style={styles.stepContainer}>
            <View style={styles.step}>
              <View
                style={[
                  styles.iconContainer,
                  isActive && styles.iconContainerActive,
                ]}
              >
                <Ionicons
                  name={step.icon as any}
                  size={24}
                  color={isActive ? '#fff' : '#999'}
                />
              </View>
              <Text
                style={[
                  styles.label,
                  isActive && styles.labelActive,
                ]}
              >
                {step.label}
              </Text>
            </View>
            {!isLast && (
              <View
                style={[
                  styles.line,
                  isActive && styles.lineActive,
                ]}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  stepContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  step: {
    alignItems: 'center',
    gap: 8,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerActive: {
    backgroundColor: '#FF6B35',
  },
  label: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  labelActive: {
    color: '#333',
    fontWeight: '600',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  lineActive: {
    backgroundColor: '#FF6B35',
  },
});
