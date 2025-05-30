import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { OrdersMain } from '../screens/App/Orders';
const OrdersStack = createStackNavigator();

export const OrdersNavigator = () => {
    return (
        <OrdersStack.Navigator
            screenOptions={{
                headerShown: false,
            }}>
            <OrdersStack.Screen
                name="OrdersMain"
                component={OrdersMain}
            />
        </OrdersStack.Navigator>
    );
};
