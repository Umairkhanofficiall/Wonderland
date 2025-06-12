import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Login } from '../screens/Auth/Login';
//import { SignUp } from '../screens/Auth/SignUp';
//import { TwoFA } from '../screens/Auth/TwoFA';
import { PinLogin } from '../screens/Auth/PinLogin';
export type AuthStackParamList = {
  Login: undefined,
  PinLogin: undefined,
};

const Stack = createStackNavigator();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,

      }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="PinLogin" component={PinLogin} />
      {/* <Stack.Screen name="TwoFA" component={TwoFA} /> */}
    </Stack.Navigator>
  );
};
