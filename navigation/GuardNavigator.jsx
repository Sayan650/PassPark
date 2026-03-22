import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import GuardHomeScreen from '../screens/guard/GuardHomeScreen';
import ScanResultValidScreen from '../screens/guard/ScanResultValidScreen';
import ScanResultInvalidScreen from '../screens/guard/ScanResultInvalidScreen';
import DailyLogScreen from '../screens/guard/DailyLogScreen';
import { colors } from '../theme/colors';

const Stack = createStackNavigator();

export default function GuardNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="GuardHome" component={GuardHomeScreen} />
      <Stack.Screen name="ScanResultValid" component={ScanResultValidScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="ScanResultInvalid" component={ScanResultInvalidScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="DailyLog" component={DailyLogScreen} options={{ headerShown: true, title: "Today's Log", headerStyle: { backgroundColor: colors.neutralBg }, headerTintColor: colors.primary, headerTitleStyle: { fontFamily: 'Inter_600SemiBold' } }} />
    </Stack.Navigator>
  );
}
