import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { WHMain } from '../screens/App/WH';
import { WH_Management } from '../screens/App/WH/WH_Managemnt';
import { WH_Inbound } from '../screens/App/WH/Inbound';
import { WH_PickPack } from '../screens/App/WH/Pick&Pack';
import { WH_Logistics } from '../screens/App/WH/Logistics';
import { WH_Production } from '../screens/App/WH/Production';
import { QrScan } from '../screens/App/WH/QRScan';
const WHStack = createStackNavigator();

export const WHStackNavigator = () => {
  return (
    <WHStack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <WHStack.Screen name="WHMain" component={WHMain} />
      <WHStack.Screen name="WH_Management" component={WH_Management} />
       <WHStack.Screen name="QrScan" component={QrScan} />
      <WHStack.Screen name="WH_Inbound" component={WH_Inbound} />
      <WHStack.Screen name="WH_PickPack" component={WH_PickPack} />
      <WHStack.Screen name="WH_Logistics" component={WH_Logistics} />
      <WHStack.Screen name="WH_Production" component={WH_Production} />


    </WHStack.Navigator>
  );
};
