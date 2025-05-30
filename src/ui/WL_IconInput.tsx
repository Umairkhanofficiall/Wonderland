import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import EmailIcon from '../assets/_Login/EmailIcon';
import rfSpacing from '../theme/rfSpacing';
import colors from '../theme/colors';

const WL_IconInput = ({ LeftIcon, keyboardType, state, setState, isEditAble, placeholder }: any) => {
    //  const [password, setPassword] = useState('');

    return (
        <View style={styles.container}>
            <LeftIcon />
            <TextInput
                style={styles.input}
                placeholder={placeholder}
                keyboardType={keyboardType}
                editable={isEditAble}
                value={state}
                onChangeText={setState}
                placeholderTextColor="#888"
            />

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        borderColor: colors.WL_BorderColor,
        borderWidth: 1,
        borderRadius: rfSpacing.m,
        alignItems: 'center',
        paddingHorizontal: rfSpacing.s,
        marginVertical: rfSpacing.s,
        backgroundColor: colors.WL_White,
        marginHorizontal: rfSpacing['4xl'],
    },
    leftIcon: {
        marginRight: rfSpacing.s,
    },
    input: {
        flex: 1,
        //   paddingVertical: rfSpacing.m,
        fontSize: rfSpacing.xl,
        color: colors.WL_HeadingColor,
        paddingLeft: rfSpacing['4xl'],
    },
    rightIcon: {
        paddingHorizontal: rfSpacing.xxs,
    },
});

export default WL_IconInput;
