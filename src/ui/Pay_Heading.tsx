import React from 'react';
import {Text, Pressable, StyleSheet, View} from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
const Pay_Heading = ({Title}: any) => {
  return <Text style={styles.txt}>{Title}</Text>;
};

const styles = StyleSheet.create({
  txt: {
    fontWeight: '600',
    fontSize: rfSpacing.xxl,
    color:colors.PR_HeadingColor,
    
  },
});

export default Pay_Heading;
