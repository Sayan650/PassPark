import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import LivePassMonitorScreen from '../screens/admin/LivePassMonitorScreen';
import OverstayScreen from '../screens/admin/OverstayScreen';
import ResidentListScreen from '../screens/admin/ResidentListScreen';
import ResidentDetailScreen from '../screens/admin/ResidentDetailScreen';
import AddResidentScreen from '../screens/admin/AddResidentScreen';
import AnalyticsScreen from '../screens/admin/AnalyticsScreen';
import SettingsScreen from '../screens/admin/SettingsScreen';

const Tab = createBottomTabNavigator();
const DashStack = createStackNavigator();
const PassesStack = createStackNavigator();
const ResidentsStack = createStackNavigator();

function DashStackScreen() {
  return (
    <DashStack.Navigator screenOptions={{ headerShown: false }}>
      <DashStack.Screen name="DashboardMain" component={AdminDashboardScreen} />
      <DashStack.Screen name="Overstay" component={OverstayScreen} options={{ headerShown: true, title: 'Overstays', headerStyle: { backgroundColor: colors.neutralBg }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
    </DashStack.Navigator>
  );
}

function PassesStackScreen() {
  return (
    <PassesStack.Navigator screenOptions={{ headerShown: false }}>
      <PassesStack.Screen name="LiveMonitorMain" component={LivePassMonitorScreen} />
    </PassesStack.Navigator>
  );
}

function ResidentsStackScreen() {
  return (
    <ResidentsStack.Navigator screenOptions={{ headerShown: false }}>
      <ResidentsStack.Screen name="ResidentListMain" component={ResidentListScreen} />
      <ResidentsStack.Screen name="ResidentDetail" component={ResidentDetailScreen} options={{ headerShown: true, title: 'Resident', headerStyle: { backgroundColor: colors.neutralBg }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
      <ResidentsStack.Screen name="AddResident" component={AddResidentScreen} options={{ headerShown: true, title: 'Add Resident', headerStyle: { backgroundColor: colors.white }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
    </ResidentsStack.Navigator>
  );
}

export default function AdminNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.neutralLight,
          height: 60,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.neutralMid,
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 10,
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Passes') iconName = focused ? 'ticket' : 'ticket-outline';
          else if (route.name === 'Residents') iconName = focused ? 'people' : 'people-outline';
          else if (route.name === 'Reports') iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          else if (route.name === 'Settings') iconName = focused ? 'settings' : 'settings-outline';
          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashStackScreen} />
      <Tab.Screen name="Passes" component={PassesStackScreen} />
      <Tab.Screen name="Residents" component={ResidentsStackScreen} />
      <Tab.Screen name="Reports" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
