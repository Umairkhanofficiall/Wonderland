import * as React from 'react';
import { DrawerContent } from '../screens/App/DrawerContent';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View } from 'react-native';
import { DashBoardMain } from '../screens/App/Dashboard';
import { BottomTabNavigator } from './BottomTabNavigator';
import { ProfileStackNavigator } from './ProfileNavigator';
import { WMSStackNavigator } from './WMSNavigator';
import { Notifications } from '../screens/App/Notifications';
const Drawer = createDrawerNavigator();
// const initialRouteName = () => {
//   return (
//     <View style={{flex: 1, backgroundColor: 'red'}}>
//       {/* ... other components ... */}
//     </View>
//   );
// };

export const HamburgerNavigator = () => {
  return (
    <Drawer.Navigator
      //    useLegacyImplementation
      initialRouteName="BottomTabNavigator"
      screenOptions={{
        drawerStyle: { width: '90%' },
        headerShown: false,
        drawerType: 'slide',
      }}
      drawerContent={props => <DrawerContent {...props} />}>
      <Drawer.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
      <Drawer.Screen name="ProfileStackNavigator" component={ProfileStackNavigator} />
      <Drawer.Screen name="WMSStackNavigator" component={WMSStackNavigator} />
      <Drawer.Screen name="DashBoardMain" component={DashBoardMain} />
      <Drawer.Screen name="Notifications" component={Notifications} />
    </Drawer.Navigator>
  );
};
