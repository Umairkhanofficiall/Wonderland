import React from 'react';
import {Text, TextInput, Pressable, StyleSheet, View} from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
const Pay_Input = ({Title}: any) => {
  return (
    <View style={styles.inputEmail}>
      <TextInput
        style={styles.inputStyle}
        //     onBlur={handleBlur('Email')}
        //    onChangeText={handleChange('Email')}
        //  value={values.Email}
        placeholder={Title}
        placeholderTextColor={colors.PR_inputGray}
        keyboardType="email-address"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputEmail: {
    marginHorizontal: rfSpacing['4xl'],
  },
  inputStyle: {
    fontSize: rfSpacing.xl,
    backgroundColor: colors.PR_InputClor,
    borderRadius: rfSpacing.s,
    paddingLeft: rfSpacing.s,
    color:colors.PR_HeadingColor,
  },
});

export default Pay_Input;
