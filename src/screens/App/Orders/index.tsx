import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  Image,
  View,
  Alert,
} from 'react-native';
import Screen from '../../../ui/Screen';
import { DrawerActions } from '@react-navigation/native';
import styles from '../../Auth/styles';
import WL_Header from '../../../ui/WL_Header';
export const OrdersMain = ({ navigation }: any) => {
  return (
    <Screen>
      <WL_Header
        heading={'Orders'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      />
    </Screen>
  );
};


