import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Alert,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import Screen from '../../../ui/Screen';
import WL_Header from '../../../ui/WL_Header';
import { DrawerActions } from '@react-navigation/native';
import WL_HeaderProfile from '../../../ui/WL_HeaderProfile';
import ScroolAuth from '../../../ui/ScrollAuth';
import rfSpacing from '../../../theme/rfSpacing';
import colors from '../../../theme/colors';
import EmailIcon from '../../../assets/_Login/EmailIcon';
import WL_IconInput from '../../../ui/WL_IconInput';
import styles from '../../Auth/styles';
import WL_PrimaryButton from '../../../ui/WL_PrimaryButton';
import LogOutIcon from '../../../assets/_SideDrawer/LogOutIcon';
import UserCodeIcon from '../../../assets/_Profile/UserCodeIcon';
import EmailIconBlue from '../../../assets/_Profile/EmailIconBlue';
import CompanyIdIcon from '../../../assets/_Profile/CompanyIDIcon';
import PhneNumberIcon from '../../../assets/_Profile/PhoneNumberIcon';
import WL_PrimaryButtonIcon from '../../../ui/WL_PrimaryButtonIcon';
export const ProfileMain = ({ navigation }: any) => {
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
      />  */}
      <WL_HeaderProfile
        title={'Profile'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        ThemePress={() => Alert.alert('ThemePress')}
      />

      <Text style={styles.inputTitle}>User Code</Text>
      <WL_IconInput
        LeftIcon={UserCodeIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'User Code'}
      />

      <Text style={styles.inputTitle}>Email</Text>
      <WL_IconInput
        LeftIcon={EmailIconBlue}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Email'}
      />



      <Text style={styles.inputTitle}>Company ID</Text>
      <WL_IconInput
        LeftIcon={CompanyIdIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Company ID'}
      />

      <Text style={styles.inputTitle}>Phone Number</Text>
      <WL_IconInput
        LeftIcon={PhneNumberIcon}
        keyboardType={"email-address"}
        state={Email}
        setState={SetEmail}
        isEditAble={false}
        placeholder={'Phone Number'}
      />

      <View
        style={styles.F1_JC_E_MB_L}>
        <WL_PrimaryButtonIcon
          Title="Privacy & Security"
          //  PressFun={handleSubmit} TwoFA
            PressFun={() => navigation.navigate('AccountSecurity')}
          // PressFun={() => props.navigation.navigate('SignUp')}
        //  PressFun={() => setUserAuthentic(true)}
        />
      </View>

           {/* Logout */}
           <View style={{alignItems:'center',}}>
          <TouchableOpacity
          onPress={()=>setUserAuthentic(false)}
          style={styles.logout}>
            {/* <Icon name="logout" size={20} color="red" /> */}
            <LogOutIcon />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
          </View>
    </ScroolAuth>
  );
};
