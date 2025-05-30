import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { WHMain } from '../screens/App/WH';
const WHStack = createStackNavigator();

export const WHStackNavigator = () => {
  return (
    <WHStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <WHStack.Screen name="WHMain" component={WHMain} />
    </WHStack.Navigator>
  );
};
