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
import PasswordIcon from '../../../../assets/_Login/PasswordIcon';
export const ResetPassword = ({ navigation }: any) => {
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
        title={'Reset Password'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        ThemePress={() => Alert.alert('ThemePress')}
      />

      <Text style={styles.inputTitle}>Current Password</Text>
      <WL_IconInput
        LeftIcon={PasswordIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Current Password'}
      />

      <Text style={styles.inputTitle}>New Password</Text>
      <WL_IconInput
        LeftIcon={PasswordIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'New Password'}
      />



      <Text style={styles.inputTitle}>Confirm New Password</Text>
      <WL_IconInput
        LeftIcon={PasswordIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Confirm New Password'}
      />


      <View
        style={styles.MT_L}>
        <WL_PrimaryButton
          Title="Update Password"
        //  PressFun={handleSubmit} TwoFA
        //  PressFun={() => props.navigation.navigate('TwoFA')}
        // PressFun={() => props.navigation.navigate('SignUp')}
        //  PressFun={() => setUserAuthentic(true)}
        />
      </View>
    </ScroolAuth>
  );
};
