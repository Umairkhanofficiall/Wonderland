import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import EmailIcon from '../assets/_Login/EmailIcon';

const WL_PrimaryButton = ({ Title, PressFun }: any) => {
  return (
    <Pressable onPress={PressFun} style={styles.buttonBgStyle}>
    
      <Text style={styles.buttonTextStyle}>{Title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonBgStyle: {
    backgroundColor: colors.WL_Primary,
    marginHorizontal: rfSpacing['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rfSpacing.m,
  },
  buttonTextStyle: {
    fontSize: rfSpacing.xxl,
    fontWeight: '400',
    paddingVertical: rfSpacing.l,
    color: colors.white,
  },
});

export default WL_PrimaryButton;
