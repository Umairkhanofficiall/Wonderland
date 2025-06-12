import React, { useState, useContext, useEffect } from 'react';
import EcomContext from '../../../contextApi/DataProvider';
import {
  Image,
  Alert,
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import Pay_CardShadow from '../../../ui/Pay_CardShadow';
import * as Animatable from 'react-native-animatable';

import Loader from '../../../ui/Loader';
import ShowToast from '../../../ui/Toast';
import styles from '../styles';
import { LoginImages } from '../../../ui/Images';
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
import rfSpacing from '../../../theme/rfSpacing';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Pay_Heading from '../../../ui/Pay_Heading';
import Pay_DescriptionC from '../../../ui/Pay_DescriptionC';
import Logo from '../../../assets/_Login/LogoSVG';
import colors from '../../../theme/colors';
import WL_IconInput from '../../../ui/WL_IconInput';
import WL_PrimaryButton from '../../../ui/WL_PrimaryButton';
import WL_RoleSelector from '../../../ui/WL_RoleSelector';
import WL_PasswordInput from '../../../ui/WL_InputPassword';
import WL_EmailInput from '../../../ui/WL_IconInput';
import FaceLogin from '../../../assets/_Login/FaceLogin';
import EmailIcon from '../../../assets/_Login/EmailIcon';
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
export const Login: React.FC<Props> = props => {
  const { setUserAuthentic, Data, setData, UserType, setUserType }: any =
    useContext(EcomContext);

  const [email, setEmail] = useState('');

  const [selectedRole, setSelectedRole] = useState('User');


  const [hidePass, setHidePass] = useState(true);
  const [isLoading, setisLoading] = useState(false);
  const [toggleCheckBox, setToggleCheckBox] = useState(false)

  const versionTxt = 'App Version 0.0.1';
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
    <ScrollAuth>
      <View style={styles.aLogin}>
        <View
          style={styles.F1_AI_CJC_E}>
          <View style={{
            height: rfSpacing['1H'],
            width: rfSpacing['1H'],
            marginTop: rfSpacing['6xl'],
            marginBottom: rfSpacing['4xl']
          }}>
            <Logo />
          </View>
        </View>

        <WL_RoleSelector selectedRole={selectedRole} setSelectedRole={setSelectedRole} />

        <View style={styles.AI_C_MT_XS}>
          <Text style={{
            fontWeight: '900',
            fontSize: rfSpacing['4xxm'],
            color: colors.PR_HeadingColor,
          }}>Welcome Back</Text>
        </View>

        <Pay_DescriptionC
          Title={'Sign In to continue'}
        />
      </View>


      <View style={styles.bLogin}>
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
              <WL_IconInput
                LeftIcon={EmailIcon}
                keyboardType={"email-address"}
                state={email}
                setState={setEmail}
                isEditAble={true}
                placeholder={'Email'}
              />
              <WL_PasswordInput />


              <View style={{
                justifyContent: 'flex-end',
                // marginVertical: rfSpacing.xl,
              }}>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: rfSpacing['4xl'],
                    //   marginTop: rfSpacing.lvs,
                  }}>
                  <View style={styles.F1_FD_R}>

                    <TouchableOpacity
                   //   onPress={() => Alert.alert('Design Screen Missing')}
                        onPress={() => props.navigation.navigate('PinLogin')}
                      style={styles.F1_JC_C_MV_4}>
                      <Text style={styles.FW_7_C_B_FS_L}>
                       Login With Pin
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => Alert.alert('Design Screen Missing')}
                    //  onPress={() => props.navigation.navigate('TwoFA')}
                    style={styles.F1_AI_FE_JC_C_MV_4}>
                    <Text style={styles.FW_7_C_B_FS_L}>
                      Forgot password?
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View
                style={styles.F1_JC_E_MB_L}>
                <WL_PrimaryButton
                  Title="Sign in"
                  //  PressFun={handleSubmit} TwoFA
                  //  PressFun={() => props.navigation.navigate('TwoFA')}
                  // PressFun={() => props.navigation.navigate('SignUp')}
                  PressFun={() => setUserAuthentic(true)}
                />

              </View>
            </>
          )}
        </Formik>

      </View>



      <View style={styles.cLogin}>
        <View
          style={styles.AI_C_JC_C_MT_L}>
          <Text style={styles.C_D_FS_L_FW_6}> or sign in with FaceID </Text>
        </View>

        <Pressable
          onPress={() => Alert.alert('WIP')}
          style={{
            marginTop: rfSpacing.l,
            marginBottom: rfSpacing.xxl,
            alignSelf: "center",
          }}>
          <FaceLogin />
        </Pressable>

        <View
          style={styles.AI_C_JC_C_MT_XXL}>
          <View style={{ flexDirection: "row", alignItems: 'center' }}>

            <View style={{}}>
              <Text style={styles.C_D_FS_L_FW_6}> Don't have an account ?</Text>
            </View>
            <Pressable
              onPress={() => Alert.alert('Design Screen Missing')}
              style={{ marginLeft: rfSpacing['4xl'] }}>
              <Text style={styles.FW_7_C_B_FS_L}>
                Sign Up
              </Text>
            </Pressable>
          </View>


          <View>

          </View>

        </View>
      </View>
    </ScrollAuth>
  );
};
