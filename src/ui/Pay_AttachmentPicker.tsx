import React, { useState } from 'react';
import { Text, Alert, Platform, TextInput, Pressable, StyleSheet, View } from 'react-native';
import DatePickerIcon from '../assets/_PayRoll/DatePicker';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import DateTimePicker from '@react-native-community/datetimepicker';
const Pay_AttachmentPicker = ({ Title, setDateDisplay }: any) => {
    return (
        <View style={styles.inputEmail}>
            <Text style={styles.titleText}>{Title}</Text>
            <View style={styles.inputStyle}>
                <View style={styles.f4}>
                    <Text style={styles.placeHolderTxt}>File </Text>
                </View>
                <Pressable
                    //   onPress={() => showPicker()}
                    style={styles.AttachmentDiv}>
                    <Text style={styles.btnBrowse}>Browse</Text>
                </Pressable>

            </View>
        </View>
    );
};

const styles = StyleSheet.create({

    //Pay Attachment
    f4: {
        flex: 4
    },
    AttachmentDiv: {
        flex: 2,
        alignItems: 'center',
        marginRight: rfSpacing.l,
        paddingVertical: rfSpacing.xxs,
        backgroundColor: colors.MainPrimaryColor,
        justifyContent: 'center',
        borderRadius: rfSpacing.l

    },
    btnBrowse: {
        fontSize: rfSpacing.xl,
        color: colors.PR_White,
        padding: rfSpacing.xxs,

    },

    titleText: {
        color: colors.PR_HeadingColor,
        fontSize: rfSpacing.xl,
        marginVertical: rfSpacing.s,
    },
    inputEmail: {
        marginHorizontal: rfSpacing['4xl'],

    },
    placeHolderTxt: {
        fontSize: rfSpacing.xl,
        color: colors.PR_DescLightGray,
    },
    inputStyle: {
        backgroundColor: colors.PR_InputClor,
        borderRadius: rfSpacing.s,
        paddingLeft: rfSpacing.s,
        paddingVertical: rfSpacing.xxl,
        flexDirection: 'row'
    },
});

export default Pay_AttachmentPicker;
