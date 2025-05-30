import * as React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import { ReportMain } from '../screens/App/Report';
const ReportStack = createStackNavigator();

export const ReportStackNavigator = () => {
  return (
    <ReportStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <ReportStack.Screen name="ReportMain" component={ReportMain} />
    </ReportStack.Navigator>
  );
};
