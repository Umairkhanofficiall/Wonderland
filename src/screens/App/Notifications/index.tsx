import React, { useState, useContext } from 'react';
import { Alert, Button, StyleSheet, View, Text } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser } from '../../../storage';
import Screen from '../../../ui/Screen';
import WL_Header from '../../../ui/WL_Header';
import { DrawerActions } from '@react-navigation/native';
import ScroolAuth from '../../../ui/ScrollAuth';
import WL_NotificationH from '../../../ui/WL_HeadingNotification';
import UserCodeIcon from '../../../assets/_Profile/UserCodeIcon';
import rfSpacing from '../../../theme/rfSpacing';
import colors from '../../../theme/colors';
import ThreeDotsIcon from '../../../assets/_Profile/ThreeDotsIcon';
import BoxNotifIcon from '../../../assets/_Profile/BoxNotifIcon';

export const Notifications = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic }: any = useContext(EcomContext);

  const newNotification = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      orderNum: 'Order #ORD-3421 Checked & Approved',
      status: 'Status: All pallets verified and marked “OK”.',
      days: '4d',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      orderNum: 'Order #ORD-3421 Checked & Approved',
      status: 'Status: All pallets verified and marked “OK”.',
      days: '4d',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      orderNum: 'Order #ORD-3421 Checked & Approved',
      status: 'Status: All pallets verified and marked “OK”.',
      days: '4d',
    },
  ];
  return (
    <ScroolAuth>
      <WL_Header
        heading={'Notifications'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        //   MenuPress={() => Alert.alert('MenuPress')}
        NotificationPress={() => navigation.navigate('Notifications')}
        ThemePress={() => Alert.alert('ThemePress')}
      />

      <WL_NotificationH Title={'New'} />

      <WL_NotificationH Title={'Earlier'} />

      <View style={{
        flexDirection: 'row', 
        //marginHorizontal: rfSpacing['4xl'],
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:'#E6F5FF'
      }}>
        <View style={{
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.WL_White,
          height: rfSpacing['6xl'],
          width: rfSpacing['6xl'],
          borderRadius: rfSpacing['4xl'],

        }}>
          <BoxNotifIcon />
        </View>
        <View style={{ flex: 5, justifyContent: 'center' }}>
          <Text style={{ color: colors.WL_HeadingColor, fontSize: rfSpacing.l }}>{newNotification[0].orderNum}</Text>
          <Text style={{ color: colors.WL_HeadingColor, fontSize: rfSpacing.l }}>{newNotification[0].status}</Text>
          <Text style={{ color: colors.WL_DescLightGray, fontSize: rfSpacing.l }}>{newNotification[0].days}</Text>
        </View>
        <View style={{ flex: 1, paddingVertical: rfSpacing['4xlT'], backgroundColor: 'blue', justifyContent: "center", alignItems: "center" }}>
          <ThreeDotsIcon />
        </View>
      </View>
    </ScroolAuth>
  );
};


