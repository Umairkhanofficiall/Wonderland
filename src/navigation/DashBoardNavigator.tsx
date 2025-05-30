import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DashBoardMain } from '../screens/App/Dashboard';
const DashBoardStack = createStackNavigator();

export const DashBoardNavigator = () => {
  return (
    <DashBoardStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <DashBoardStack.Screen name="DashBoardMain" component={DashBoardMain} />
    </DashBoardStack.Navigator>
  );
};
