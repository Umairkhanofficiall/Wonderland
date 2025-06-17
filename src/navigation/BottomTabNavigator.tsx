import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { WHStackNavigator } from './WHNavigator';
import { ReportStackNavigator } from './ReportNavigator';
import { OrdersNavigator } from './OrdersNavigator';
import { DashBoardNavigator } from './DashBoardNavigator';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

import DashBoardIcon from '../assets/_BottomTab/DashBoardIcon';
import DashBoardIconAC from '../assets/_BottomTab/DashBoardIconAC';
import OrdersINAC from '../assets/_BottomTab/OrdersINAC';
import OrdersAC from '../assets/_BottomTab/OrdersAC';
import WareHouseINAC from '../assets/_BottomTab/WareHouseINAC';
import WareHouseAC from '../assets/_BottomTab/WareHouseAC';
import ReportINAC from '../assets/_BottomTab/ReportINAC';
import ReportAC from '../assets/_BottomTab/ReportAC';
import { WMSDashBoardMain } from '../screens/App/WMSDashboard';
import { WMSStackNavigator } from './WMSNavigator';
const BottomStack = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <BottomStack.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.PR_White,
          paddingVertical: rfSpacing.xxs,
          //      borderTopLeftRadius: rfSpacing['4xl'],
          //    borderTopRightRadius: rfSpacing['4xl'],
          //   position: 'absolute',
          //  overflow: 'hidden',
        },
        headerShown: false,
        tabBarActiveTintColor: colors.WL_Primary,

      }}>
      {/* <BottomStack.Screen
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            focused ? <DashBoardIconAC /> : <DashBoardIcon />
          ),
        }}
        name="Dashboard"
        component={DashBoardNavigator}
      /> */}

       <BottomStack.Screen
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            focused ? <OrdersAC /> : <OrdersINAC />
          ),
        }}
        name="WMSDashboard"
        component={WMSStackNavigator}
      /> 

      <BottomStack.Screen
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            focused ? <WareHouseAC /> : <WareHouseINAC />
          ),
        }}
        name="Warehouse"
        component={WHStackNavigator}
      />
      {/* <BottomStack.Screen
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            focused ? <ReportAC /> : <ReportINAC />
          ),
        }}
        name="Report"
        component={ReportStackNavigator}
      /> */}
    </BottomStack.Navigator>
  );
};
