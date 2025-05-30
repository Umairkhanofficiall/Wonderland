import React from 'react';
import { Text, TextInput, Pressable, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
const Pay_SearchBar = ({ Title, SearchIn, setSearchIn }: any) => {
    return (
        <View style={styles.inputEmail}>
            <TextInput
                style={styles.inputStyle}
                //    onBlur={handleBlur('Email')}
                onChangeText={setSearchIn}
                value={SearchIn}
                placeholder={Title}
                placeholderTextColor={colors.PR_inputGray}
                keyboardType="email-address"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    inputEmail: {
    },
    inputStyle: {
        height: rfSpacing['6xl'],
        paddingVertical: 0,
        fontSize: rfSpacing.xl,
        backgroundColor: colors.PR_White,
        borderRadius: rfSpacing.s,
        paddingLeft: rfSpacing.s,
        color: colors.PR_HeadingColor,
    },
});

export default Pay_SearchBar;
