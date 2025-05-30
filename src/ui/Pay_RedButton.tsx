import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

const Pay_RedButton = ({ Title, PressFun }: any) => {
  return (
    <Pressable onPress={PressFun} style={styles.buttonBgStyle}>
      <Text style={styles.buttonTextStyle}>{Title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonBgStyle: {
    backgroundColor: colors.PR_Red,
    width: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rfSpacing.m,
  },
  buttonTextStyle: {
    fontSize: rfSpacing.xxl,
    fontWeight: '400',
    paddingVertical:rfSpacing.m,
    color: colors.PR_White,
  },
});

export default Pay_RedButton;
