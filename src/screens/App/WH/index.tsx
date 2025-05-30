import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Alert,
} from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import WL_Header from '../../../ui/WL_Header';
import Screen from '../../../ui/Screen';
import { DrawerActions } from '@react-navigation/native';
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
    <Screen>
      <WL_Header
        heading={'WareHouse'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      />
    </Screen>
  );
};
