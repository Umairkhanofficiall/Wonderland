import React from 'react';
import { Text, TextInput, Pressable, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
const Pay_InputWithTitle = ({ Title, placeHold }: any) => {
    return (
        <View style={styles.inputEmail}>
            <Text style={styles.titleText}>{Title}</Text>
            <TextInput
                style={styles.inputStyle}
                //     onBlur={handleBlur('Email')}
                //    onChangeText={handleChange('Email')}
                //  value={values.Email}
                placeholder={placeHold}
                placeholderTextColor={colors.PR_DescLightGray}
                keyboardType="email-address"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    titleText: {
        color: colors.PR_HeadingColor,
        fontSize: rfSpacing.xl,
        marginVertical: rfSpacing.s,
        
    },
    inputEmail: {
        marginHorizontal: rfSpacing['4xl'],
    },
    inputStyle: {
        fontSize: rfSpacing.xl,
        backgroundColor: colors.PR_InputClor,
        borderRadius: rfSpacing.s,
        paddingLeft: rfSpacing.s,
        color: colors.PR_HeadingColor,
    },
});

export default Pay_InputWithTitle;
