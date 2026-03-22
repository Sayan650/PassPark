import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

import HomeScreen from '../screens/resident/HomeScreen';
import CreatePassScreen from '../screens/resident/CreatePassScreen';
import PassReadyScreen from '../screens/resident/PassReadyScreen';
import MyPassesScreen from '../screens/resident/MyPassesScreen';
import PassDetailScreen from '../screens/resident/PassDetailScreen';
import ProfileScreen from '../screens/resident/ProfileScreen';
import HistoryScreen from '../screens/resident/HistoryScreen';

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();
const PassStack = createStackNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="CreatePass" component={CreatePassScreen} options={{ headerShown: true, title: 'New Visitor Pass', headerStyle: { backgroundColor: colors.white }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
      <HomeStack.Screen name="PassReady" component={PassReadyScreen} options={{ headerShown: false }} />
      <HomeStack.Screen name="PassDetail" component={PassDetailScreen} options={{ headerShown: true, title: 'Pass Details', headerStyle: { backgroundColor: colors.neutralBg }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
      <HomeStack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: true, title: 'Profile', headerStyle: { backgroundColor: colors.neutralBg }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
    </HomeStack.Navigator>
  );
}

function PassStackScreen() {
  return (
    <PassStack.Navigator screenOptions={{ headerShown: false }}>
      <PassStack.Screen name="MyPassesMain" component={MyPassesScreen} />
      <PassStack.Screen name="PassDetail" component={PassDetailScreen} options={{ headerShown: true, title: 'Pass Details', headerStyle: { backgroundColor: colors.neutralBg }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
    </PassStack.Navigator>
  );
}

export default function ResidentNavigator() {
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
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'MyPasses') iconName = focused ? 'ticket' : 'ticket-outline';
          else if (route.name === 'History') iconName = focused ? 'time' : 'time-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackScreen} />
      <Tab.Screen name="MyPasses" component={PassStackScreen} options={{ title: 'My Passes' }} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
