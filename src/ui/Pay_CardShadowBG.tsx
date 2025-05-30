import React from 'react';
import { Text, Pressable, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
//import scale from '../theme/scale';
const Pay_CardShadowBG = ({ children }: any) => {
  return (
    <View
      style={styles.BgStyle}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  BgStyle: {
    backgroundColor: colors.PR_White,
  //  flex: 1,
  //  marginHorizontal: rfSpacing['4xl'],
    marginVertical: rfSpacing.m,
    borderRadius: rfSpacing.xxl,
    gap: rfSpacing.xl,
  //  height: 'auto',
    elevation: 2,
  },
});

export default Pay_CardShadowBG;
