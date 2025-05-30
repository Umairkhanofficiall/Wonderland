import React from 'react';
import {Text, Pressable, StyleSheet, View} from 'react-native';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
const Pay_MiniTitle = ({Title}: any) => {
  return <Text style={styles.txt}>{Title}</Text>;
};

const styles = StyleSheet.create({
  txt: {
    fontSize: rfSpacing.xl,
    fontWeight:'400',
    color:colors.heading_black,
  },
});

export default Pay_MiniTitle;
