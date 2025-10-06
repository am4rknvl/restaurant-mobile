import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import KitchenDashboardScreen from '../screens/kitchen/KitchenDashboardScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

export type ChefTabParamList = {
  Kitchen: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<ChefTabParamList>();

export default function ChefNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Kitchen') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Kitchen" 
        component={KitchenDashboardScreen}
        options={{ title: 'Orders' }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
