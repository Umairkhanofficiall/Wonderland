import React, { useState, useContext, useEffect, useRef } from 'react';
import { Alert, View, Text } from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import { DrawerActions } from '@react-navigation/native';
import WL_Header from '../../../ui/WL_Header';
import Screen from '../../../ui/Screen';
import ThemeIcon from '../../../assets/_Header/ThemeIcon';
import colors from '../../../theme/colors';
import rfSpacing from '../../../theme/rfSpacing';
import BoxIcon from '../../../assets/_Header/BoxIcon';
import WL_DashBoardFig1 from '../../../ui/WL_DashBoardFig1';
import styles from '../../Auth/styles';
import Pay_Heading from '../../../ui/Pay_Heading';
import WL_ListHeader from '../../../ui/WL_ListHeader';
export const DashBoardMain = ({ navigation }: any) => {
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
        heading={'WMS Dashboard'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        //   MenuPress={() => Alert.alert('MenuPress')}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      />
      <View style={styles.FD_R_MH_4_MT_4_G_5}>
        <WL_DashBoardFig1
          CircleIcon={BoxIcon}
          title={"Total Inventory"} digit={4600}
          bgColor={'#DFE7FF'} />
        <WL_DashBoardFig1
          CircleIcon={BoxIcon}
          title={"Shipments Total"}
          digit={24}
          bgColor={'#E4F8E9'}
        />
        <WL_DashBoardFig1
          CircleIcon={BoxIcon}
          title={"Low Stock Items"}
          digit={3}
          bgColor={'#FAE4E6'}
        />

      </View>

      <WL_ListHeader title={'Low Stock Alerts'} pressFun={()=>Alert.alert('get list')}/>




    </Screen>
  );
};
