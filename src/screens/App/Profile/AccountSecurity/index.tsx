import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Alert,
  Text,
  View
} from 'react-native';

import EcomContext from '../../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../../storage';

import { DrawerActions } from '@react-navigation/native';
import WL_HeaderProfile from '../../../../ui/WL_HeaderProfile';
import ScroolAuth from '../../../../ui/ScrollAuth';
import rfSpacing from '../../../../theme/rfSpacing';
import colors from '../../../../theme/colors';
import EmailIcon from '../../../../assets/_Login/EmailIcon';
import WL_IconInput from '../../../../ui/WL_IconInput';
import styles from '../../../Auth/styles';
import WL_PrimaryButton from '../../../../ui/WL_PrimaryButton';
import KeyIcon from '../../../../assets/_Profile/KeyIcon';
import FaceIDIcon from '../../../../assets/_Profile/FaceIDIcon';
import AutoLoginIcon from '../../../../assets/_Profile/AutoLoginIcon';
export const AccountSecurity = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  console.log(Data, "--->>");
  const [Email, SetEmail] = useState('');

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
      {/* <WL_Header
        heading={'Profile'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      /> 
      AccountSecurity
      */}
      <WL_HeaderProfile
        title={'Account Security'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        ThemePress={() => Alert.alert('ThemePress')}
      />

      <Text style={styles.inputTitle}>Reset Password</Text>
      <WL_IconInput
        LeftIcon={KeyIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Reset Password'}
      />

      <Text style={styles.inputTitle}>Face ID Login</Text>
      <WL_IconInput
        LeftIcon={FaceIDIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Face ID Login'}
      />



      <Text style={styles.inputTitle}>Auto Login</Text>
      <WL_IconInput
        LeftIcon={AutoLoginIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Auto Login'}
      />



    </ScroolAuth>
  );
};
