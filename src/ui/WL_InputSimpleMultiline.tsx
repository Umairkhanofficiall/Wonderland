import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import rfSpacing from '../theme/rfSpacing';
import colors from '../theme/colors';

const WL_InputSimpleMultiline = ({ state, setState, placeholder, title, }: any) => {

    return (
        <View style={styles.MH_4}>
            <Text style={styles.titleText}>{title}</Text>
            <View style={styles.container}>
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    multiline
                    numberOfLines={4}
                    keyboardType='email-address'
                    // editable={isEditAble}
                    value={state}
                    onChangeText={setState}
                    placeholderTextColor="#888"
                />

            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    MH_4: {
        marginHorizontal: rfSpacing['4xl'],
    },
    titleText: {
        fontSize: rfSpacing.xl,
        marginTop: rfSpacing.s,
        color: colors.WL_HeadingColor,
        fontWeight: 'bold'
    },
    container: {
        flexDirection: 'row',
        borderColor: colors.WL_BorderColor,
        borderWidth: 1,
        borderRadius: rfSpacing.m,
        alignItems: 'center',
        paddingHorizontal: rfSpacing.s,
        marginVertical: rfSpacing.s,
        backgroundColor: colors.WL_White,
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

export default WL_InputSimpleMultiline;
