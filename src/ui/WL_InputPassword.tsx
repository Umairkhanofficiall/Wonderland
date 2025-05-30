import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import EmailIcon from '../assets/_Login/EmailIcon';
import rfSpacing from '../theme/rfSpacing';
import colors from '../theme/colors';
import PasswordIcon from '../assets/_Login/PasswordIcon';
import EyeCloseIcon from '../assets/_Login/EyeIcon';

const WL_PasswordInput = () => {
    const [secureText, setSecureText] = useState(true);
    const [password, setPassword] = useState('');

    return (
        <View style={styles.container}>
            <PasswordIcon />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry={secureText}
                value={password}
                onChangeText={setPassword}
                placeholderTextColor="#888"
            />

            <TouchableOpacity onPress={() => setSecureText(!secureText)}>
                <EyeCloseIcon />
            </TouchableOpacity>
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
        fontSize: rfSpacing.xxl,
        color: colors.WL_HeadingColor,
        paddingLeft: rfSpacing['4xl'],
    },
    rightIcon: {
        paddingHorizontal: rfSpacing.xxs,
    },
});

export default WL_PasswordInput;
