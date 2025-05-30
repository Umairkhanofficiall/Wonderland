import React from 'react';
import { Text, Pressable, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
//import scale from '../theme/scale';
const Pay_CardShadow = ({ children }: any) => {
  return (
    <View
      style={styles.BgStyle}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  BgStyle: {
    //  backgroundColor: 'white',
   //  flex: 1,
     marginHorizontal: rfSpacing['4xl'],
     marginVertical: rfSpacing.m,
    // borderRadius: rfSpacing.xxl,
     gap: rfSpacing.xl,
    // height: 'auto',
    //  elevation: 1,

    backgroundColor: '#fff',
    borderRadius: rfSpacing.m,
   // padding: 20,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Android shadow
    elevation: 4,
  },
});

export default Pay_CardShadow;
