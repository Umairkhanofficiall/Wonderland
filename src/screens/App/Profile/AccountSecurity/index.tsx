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
import WL_IconInput2 from '../../../../ui/WL_IconInput2';
import ChangeText from '../../../../assets/_Profile/ChangeText';
import WL_IconInputSwitch from '../../../../ui/WL_IconInputSwitch';
export const AccountSecurity = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  console.log(Data, "--->>");
  const [Email, SetEmail] = useState('');
  const [switchValF, setswitchValF] = useState(false);
  const [switchValS, setswitchValS] = useState(false);
  const [switchValA, setswitchValA] = useState(false);

  const signOut = async () => {
    // console.log(Data.user, '--------data--------');
    const resp = await removeUser();
    if (resp) {
      //  setData(resp);
      setUserAuthentic(!UserAuthentic);
    }
  };

  const valChangeFunF = () => {
    setswitchValF(!switchValF);
  }
  const valChangeFunS = () => {
    setswitchValS(!switchValS);
  }
  const valChangeFunA = () => {
    setswitchValA(!switchValA);
  }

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
      <WL_IconInput2
        LeftIcon={KeyIcon}
        RightIcon={ChangeText}
        RightIconCLick={() => navigation.navigate('ResetPassword')}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Reset Password'}
      />



      <Text style={styles.inputTitle}>Face ID Login</Text>
      <WL_IconInputSwitch
        LeftIcon={FaceIDIcon}
        val={switchValF}
        valChange={valChangeFunF}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Face ID Login'}
      />

      <Text style={styles.inputTitle}>Security Pin Login</Text>
      <WL_IconInputSwitch
        LeftIcon={FaceIDIcon}
        val={switchValS}
        valChange={valChangeFunS}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Security Pin Login'}
      />



      <Text style={styles.inputTitle}>Auto Login</Text>
      <WL_IconInputSwitch
        LeftIcon={AutoLoginIcon}
        val={switchValA}
        valChange={valChangeFunA}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Auto Login'}
      />



    </ScroolAuth>
  );
};
