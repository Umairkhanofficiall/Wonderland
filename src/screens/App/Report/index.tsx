import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Alert,
} from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import Screen from '../../../ui/Screen';
import WL_Header from '../../../ui/WL_Header';
import { DrawerActions } from '@react-navigation/native';
import WL_HeaderProfile from '../../../ui/WL_HeaderProfile';
export const ReportMain = ({ navigation }: any) => {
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
    <Screen>
       <WL_Header
        heading={'Report'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      /> 
      {/* <WL_HeaderProfile /> */}
    </Screen>
  );
};
