import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Alert,
  Text,
  View,
} from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import WL_Header from '../../../ui/WL_Header';
import Screen from '../../../ui/Screen';
import { DrawerActions } from '@react-navigation/native';
import ScroolAuth from '../../../ui/ScrollAuth';
import rfSpacing from '../../../theme/rfSpacing';
import colors from '../../../theme/colors';
import ArrowRightIcon from '../../../assets/_DashBoard/ArrowRightIcon';
import WL_WHOPDiv from '../../../ui/WL_WHOPDiv';
export const WHMain = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  console.log(Data, "--->>");

  const signOut = async () => {
    // console.log(Data.user, '--------data--------');
    const resp = await removeUser();
    if (resp) {
      //  setData(resp);
      setUserAuthentic(!UserAuthentic);
    }
  };

  return (
    <ScroolAuth>
      <WL_Header
        heading={'WareOps'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      />

      <View style={{ marginVertical: rfSpacing.l }}>
        <Text style={{
          fontSize: rfSpacing.l,
          color: colors.WL_HeadingColor,
          textAlign: "center",
        }}>streamlined way to track and manage inventory.</Text>
      </View>

      <WL_WHOPDiv
        Title={'Warehouse Management'}
        Description={'Quality control for incoming materials'}
        PressFun={() => navigation.navigate('WH_Management')} />


      <WL_WHOPDiv
        Title={'Inbound'}
        Description={'Quality control for outgoing shipments '}
        PressFun={() => navigation.navigate('WH_Inbound')} />

      <WL_WHOPDiv
        Title={'Pick & Pack'}
        Description={'Quality control for returned products'}
        PressFun={() => navigation.navigate('WH_PickPack')} />

      <WL_WHOPDiv
        Title={'Logistics'}
        Description={'Quality control for production line'}
        PressFun={() => navigation.navigate('WH_Logistics')} />

      <WL_WHOPDiv
        Title={'Production'}
        Description={'Quality control for production line'}
        PressFun={() => navigation.navigate('WH_Production')} />

      <View style={{ marginBottom: rfSpacing.xl, }}></View>
    </ScroolAuth>
  );
};
