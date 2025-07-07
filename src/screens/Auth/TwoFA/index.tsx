import React, { useState, useContext, useEffect } from 'react';
import EcomContext from '../../../contextApi/DataProvider';
import {
  Image,
  Alert,
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import Pay_CardShadow from '../../../ui/Pay_CardShadow';
import * as Animatable from 'react-native-animatable';

import Loader from '../../../ui/Loader';
import ShowToast from '../../../ui/Toast';
import styles from '../styles';
import { TwoFAImages } from '../../../ui/Images';
import ScrollAuth from '../../../ui/ScrollAuth';
import Pay_PrimaryButton from '../../../ui/Pay_PrimaryButton';

import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../../navigation/AuthNavigator';
import { RouteProp } from '@react-navigation/native';

import { useDispatch, useSelector } from 'react-redux';
import * as Services from '../../../networking/auth/Services';

import * as yup from 'yup';
import { Formik } from 'formik';
import { storeDataLogin } from '../../../storage';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Pay_Heading from '../../../ui/Pay_Heading';
import Pay_DescriptionC from '../../../ui/Pay_DescriptionC';
import Pay_Description from '../../../ui/Pay_Description';

import { OtpInput } from "react-native-otp-entry";
import Screen from '../../../ui/Screen';
import Pay_CardShadowBG from '../../../ui/Pay_CardShadowBG';

import Auth from '../../../assets/_TwoFA/Auth';
import rfSpacing from '../../../theme/rfSpacing';

interface userData {
  $id: string;
  active: null;
  cityName: string;
  companyName: string;
  contactPersonName: string;
  contactPersonPhone: string;
  costCenter: string;
  countryName: string;
  email: string;
  empId: number;
  id: number;
  landLineNumber: number;
  managerCode: number;
  managerId: number;
  managerName: null;
  mobilenumber: string;
  name: string;
  ocrCode4: string;
  pymntGroup: string;
  salePerName: string;
  salePersonCode: number;
  sapUserCOde: string;
  slpCode: number;
  stateName: string;
  territory: number;
  typeOfUser: string;
  u_Dsd_EmpCode: string;
  u_MUPassword: string;
  u_Qut_Series: string;
  u_SECode: string;
  u_Series: string;
  u_Whs: string;
  userManagerId: number;
}
type FormData = {
  UserCode: string;
  Password: string;
};

interface Props {
  route: ScreenRouteProp;
  navigation: ScreenProp;
}

type ScreenProp = StackNavigationProp<AuthStackParamList, 'Login'>;
type ScreenRouteProp = RouteProp<AuthStackParamList, 'Login'>;

// export const Login = ({navigation}: any) => {
export const TwoFA: React.FC<Props> = props => {
  const { setUserAuthentic, Data, setData, UserType, setUserType }: any =
    useContext(EcomContext);
  const [hidePass, setHidePass] = useState(true);
  const [isLoading, setisLoading] = useState(false);

  const tagline = 'Efficient, Hygienic & Sustainable Packaging Solutions';
  const accountTxt = `Don't have an Account?`;
  const signUpTxt = ` SignUp`;
  const passwordText = `Password`;
  const username = `Email`;
  const singinTxt = 'Sign In';
  const versionTxt = 'App Version 0.0.6';
  const loginValidationSchema = yup.object().shape({
    Email: yup
      .string()
      .email('Please enter valid email')
      .required('Email Address is Required'),
    Password: yup
      .string()
      .min(4, ({ min }) => `Password must be at least ${min} characters`)
      .required('Password is required'),
  });

  const dispatch = useDispatch();

  const submtBtn = async (values?: any) => {
    setisLoading(true);
    const data = {
      email: values.Email,
      password: values.Password,
    };
    dispatch(Services.postLogin(data)).then(data => {
      console.log(data.payload, 'from login post');
      if (data?.payload?.userData) {
        storeDataLogin(data?.payload);
        setData(data?.payload);
        setUserAuthentic(true);
        setisLoading(false);
      } else {
        ShowToast('error', 'These credentials do not match our records.');
        setisLoading(false);
        //   console.log(data.payload.message,"---error");
      }
      setisLoading(false);
    });
  };

  const storeData = async (filteredDatad: any) => {
    try {
      const userProfile = JSON.stringify(filteredDatad);
      await AsyncStorage.setItem('@User1', userProfile);
    } catch (error) {
      // Error saving data
    }
  };

  if (isLoading) {
    return <Loader />;
  }
  return (
    <Screen>
      <View style={styles.fhalf}>
      </View>
     <View style={styles.twoFA}>
        <Pay_CardShadowBG>
          <Formik
            validationSchema={loginValidationSchema}
            initialValues={{ Email: '', Password: '' }}
            onSubmit={values => submtBtn(values)}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              isValid,
              touched,
            }) => (
              <>
                <View
                  style={styles.AI_C_MV_XXL}>
                  <Auth />
                </View>
                <View style={styles.AI_C}>
                  <Pay_Heading Title={'Authentication'} />
                </View>
                <View style={styles.AI_C_MH_6}>
                  <Pay_DescriptionC
                    Title={'Enter the 6 digit code that has been sent on your email'}
                  />
                </View>
                <View style={styles.Wraper2fa}>
                  <OtpInput
                    numberOfDigits={6}
                    focusColor="green"
                    autoFocus={false}
                    hideStick={true}
                    placeholder="******"
                    blurOnFilled={true}
                    disabled={false}
                    type="numeric"
                    secureTextEntry={false}
                    focusStickBlinkingDuration={500}
                    onFocus={() => console.log("Focused")}
                    onBlur={() => console.log("Blurred")}
                    onTextChange={(text) => console.log(text)}
                    onFilled={(text) => console.log(`OTP is ${text}`)}
                    textInputProps={{
                      accessibilityLabel: "One-Time Password",
                    }}
                    theme={{
                      containerStyle: styles.container2fa,
                      pinCodeContainerStyle: styles.pinCodeContainer,
                      //  pinCodeTextStyle: styles.pinCodeText,
                      //  focusStickStyle: styles.focusStick,
                      ///  focusedPinCodeContainerStyle: styles.activePinCodeContainer,
                      //  placeholderTextStyle: styles.placeholderText,
                      //  filledPinCodeContainerStyle: styles.filledPinCodeContainer,
                      //  disabledPinCodeContainerStyle: styles.disabledPinCodeContainer,
                    }}
                  />
                </View>

                <View style={styles.MV_L}>
                  <Pay_PrimaryButton
                    Title="Verify Account"
                      PressFun={() => Alert.alert('WIP')}
                  //  PressFun={() => props.navigation.navigate('SignUp')}
                  />
                </View>

                <View style={{ flexDirection: "row", marginBottom: rfSpacing.l }}>
                  {/* <View style={styles.F1_JC_E}> */}
                  <View style={{ flex: 2, alignItems: "flex-end" }}>
                    <Pay_Description Title={'Did not get the code? '} />
                  </View>
                  <TouchableOpacity
                    onPress={() => Alert.alert('WIP')}
                    style={styles.f1}>
                    <Text
                      style={styles.FW_7_C_D_FS_XL}>
                      Resend Code
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Formik>
        </Pay_CardShadowBG>
      </View>
      <View style={styles.fhalf}>

      </View>
    </Screen>
  );
};
