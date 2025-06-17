import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { WMSDashBoardMain } from '../screens/App/WMSDashboard';
const WMSStack = createStackNavigator();

export const WMSStackNavigator = () => {
  return (
    <WMSStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <WMSStack.Screen name="WMSDashBoardMain" component={WMSDashBoardMain} />
    </WMSStack.Navigator>
  );
};
