import * as React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {Login} from '../screens/Auth/Login';
//import { SignUp } from '../screens/Auth/SignUp';
//import { TwoFA } from '../screens/Auth/TwoFA';

export type AuthStackParamList = {
  Login: undefined,
  SignUp: undefined,
};

const Stack = createStackNavigator();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        
      }}>
      <Stack.Screen name="Login" component={Login} />
      {/* <Stack.Screen name="TwoFA" component={TwoFA} /> */}
    </Stack.Navigator>
  );
};
