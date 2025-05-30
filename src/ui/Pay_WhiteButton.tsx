import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

const Pay_WhiteButton = ({ Title, PressFun }: any) => {
  return (
    <Pressable onPress={PressFun} style={styles.buttonBgStyle}>
      <Text style={styles.buttonTextStyle}>{Title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonBgStyle: {
    backgroundColor: colors.PR_White,
    borderColor: colors.PR_DescLightGray,
    borderWidth: rfSpacing.xxs,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rfSpacing.m,
  },
  buttonTextStyle: {
    fontSize: rfSpacing.xxl,
    fontWeight: '400',
    paddingVertical: rfSpacing.s,
    color: colors.PR_HeadingColor,
  },
});

export default Pay_WhiteButton;
