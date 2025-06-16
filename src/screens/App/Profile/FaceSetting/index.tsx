import React, { useState, useContext } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';

import EcomContext from '../../../../contextApi/DataProvider';
import { removeUser } from '../../../../storage';
import Screen from '../../../../ui/Screen';
import WL_Header from '../../../../ui/WL_Header';
import { DrawerActions } from '@react-navigation/native';

export const FaceSetting = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic }: any = useContext(EcomContext);

  const handleBiometricAuth = async () => {
    const rnBiometrics = new ReactNativeBiometrics();

    const { available, biometryType } = await rnBiometrics.isSensorAvailable();

    if (!available) {
      Alert.alert('Biometrics not available on this device.');
      return;
    }

    rnBiometrics.simplePrompt({ promptMessage: 'Confirm Face ID' })
      .then(resultObject => {
        const { success } = resultObject;

        if (success) {
          Alert.alert('Face ID Verified Successfully!');
          // Continue with user login, token fetch etc
        } else {
          Alert.alert('Face ID authentication cancelled');
        }
      })
      .catch(() => {
        Alert.alert('Face ID authentication failed');
      });
  };

  const signOut = async () => {
    const resp = await removeUser();
    if (resp) {
      setUserAuthentic(!UserAuthentic);
    }
  };

  return (
    <Screen>
      <View style={styles.container}>
        {/* <Button title="Login with Face ID" onPress={handleBiometricAuth} />
        <Button title="Sign Out" onPress={signOut} /> */}
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: 'center',
  },
});
