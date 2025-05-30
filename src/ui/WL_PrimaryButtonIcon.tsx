import React from 'react';
import { Text, Pressable, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import EmailIcon from '../assets/_Login/EmailIcon';
import SheildIcon from '../assets/_Profile/SheildIcon copy';

const WL_PrimaryButtonIcon = ({ Title, PressFun }: any) => {
  return (
    <Pressable onPress={PressFun} style={styles.buttonBgStyle}>
      <View style={{ flex: 1, alignItems: "center" }}>
        <SheildIcon />
      </View>

      <View style={{ flex: 5, alignItems: "center" }}>
        <Text style={styles.buttonTextStyle}>{Title}</Text>
      </View>
      <View style={{ flex: 1 }}>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonBgStyle: {
    flexDirection: "row",
    backgroundColor: colors.WL_Primary,
    marginHorizontal: rfSpacing['7xl'],
    marginTop: rfSpacing.xxl,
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

export default WL_PrimaryButtonIcon;
