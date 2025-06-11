import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ProfileMain } from '../screens/App/Profile';
import { AccountSecurity } from '../screens/App/Profile/AccountSecurity';
import { ResetPassword } from '../screens/App/Profile/ResetPassword';
import { PinSetting } from '../screens/App/Profile/PinSetting';
import { FaceSetting } from '../screens/App/Profile/FaceSetting';
const ProfileStack = createStackNavigator();

export const ProfileStackNavigator = () => {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <ProfileStack.Screen name="ProfileMain" component={ProfileMain} />
      <ProfileStack.Screen name="AccountSecurity" component={AccountSecurity} />
      <ProfileStack.Screen name="ResetPassword" component={ResetPassword} />
      <ProfileStack.Screen name="PinSetting" component={PinSetting} />
      <ProfileStack.Screen name="FaceSetting" component={FaceSetting} />
    </ProfileStack.Navigator>
  );
};
