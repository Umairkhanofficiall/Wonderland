import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Alert,
  Platform,
  View,
} from 'react-native';
import styles from '../../../Auth/styles';
import EcomContext from '../../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../../storage';
import Screen from '../../../../ui/Screen';
import WL_Header from '../../../../ui/WL_Header';
import { DrawerActions } from '@react-navigation/native';
import ScroolAuth from '../../../../ui/ScrollAuth';
import rfSpacing from '../../../../theme/rfSpacing';
import Logo from '../../../../assets/_Login/LogoSVG';
import { Text } from 'react-native-animatable';
import colors from '../../../../theme/colors';
import Pay_DescriptionC from '../../../../ui/Pay_DescriptionC';
import WL_PrimaryButtonHollow from '../../../../ui/WL_PrimaryButtonHollow';
import WL_PrimaryButton from '../../../../ui/WL_PrimaryButton';
import WL_HeaderProfile from '../../../../ui/WL_HeaderProfile';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
const CELL_COUNT = 4;
export const PinSetting = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  console.log(Data, "--->>");
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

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
      <WL_HeaderProfile
        title={'Pin Code'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        ThemePress={() => Alert.alert('ThemePress')}
      />
      {/* <WL_Header
        heading={'Login by Pin Code'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      /> */}
      <View style={styles.aLogin}>
        {/* <View
          style={styles.F1_AI_CJC_E}>
          <View style={{
            height: rfSpacing['1H'],
            width: rfSpacing['1H'],
            marginTop: rfSpacing['6xl'],
            marginBottom: rfSpacing['4xl']
          }}>
            <Logo />
          </View>
        </View> */}

        {/* <WL_RoleSelector selectedRole={selectedRole} setSelectedRole={setSelectedRole} /> */}

        <View style={styles.AI_C_MT_XS}>
          {/* <Text style={{
            fontWeight: '900',
            fontSize: rfSpacing['4xxm'],
            color: colors.PR_HeadingColor,
          }}>PIN Setting</Text> */}
        </View>

        {/* <Pay_DescriptionC
          Title={'Ease Login VIA 4 Digit Pin'}
        /> */}
      </View>


      <View style={styles.AI_C_MT_XS}>
        <Text style={{
          fontWeight: '900',
          fontSize: rfSpacing.xxl,
          color: colors.PR_HeadingColor,
        }}>Set your login PIN Code</Text>
      </View>

      <Pay_DescriptionC
        Title={'Please Enter Your 4-digit Pin'}
      />
      <View style={{ marginHorizontal: rfSpacing['7xl'],justifyContent:'center', }}>
        <CodeField
          ref={ref}
          {...props}
          // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          //  autoComplete={Platform.select({ android: 'sms-otp', default: 'one-time-code' })}
          testID="my-code-input"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandler(index)}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
      </View>
      <View style={[styles.MV_L, styles.MT_7]} >
        <View style={styles.FD_R}>
          <View style={styles.f1}>
            <WL_PrimaryButtonHollow
              Title="Cancel"
              PressFun={() => navigation.goBack()}
            />
          </View>
          <View style={styles.f1}>
            <WL_PrimaryButton
              Title="Create Pin"
              PressFun={() => Alert.alert('Login Pin Saved')}
            />
          </View>
        </View>
      </View>
    </ScroolAuth>
  );
};
