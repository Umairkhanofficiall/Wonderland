import React from 'react';
import {Text, TextInput, Pressable, StyleSheet, View} from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import CheckBox from '@react-native-community/checkbox';
const Pay_CheckBox = ({toggleCheckBox,setToggleCheckBox}: any) => {
  return (
    <CheckBox
    value={toggleCheckBox}
    onValueChange={(newValue) => setToggleCheckBox(newValue)}
    onAnimationType={'bounce'}
    offAnimationType={'stroke'}
  />
  );
};

const styles = StyleSheet.create({
 
});

export default Pay_CheckBox;
