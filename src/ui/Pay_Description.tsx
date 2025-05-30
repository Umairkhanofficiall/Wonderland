import React from 'react';
import {Text, Pressable, StyleSheet, View} from 'react-native';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
const Pay_Description = ({Title}: any) => {
  return <Text style={styles.txt}>{Title}</Text>;
};

const styles = StyleSheet.create({
  txt: {
    fontSize: rfSpacing.xl,
    color:colors.PR_DescLightGray,
  },
});

export default Pay_Description;
