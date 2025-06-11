import React from 'react';
import { Text, Image, TextInput, Pressable, StyleSheet, View } from 'react-native';

import styles from '../screens/Auth/styles';
const WL_DashBoardHeader = ({ title, }: any) => {
  return (
    <View style={styles.ListHeaderContainer}>
      <View style={styles.f1_JC_C}>
        <Text style={styles.ListHeaderTxtL}>{title}</Text>
      </View>

    </View>
  );
};



export default WL_DashBoardHeader;



