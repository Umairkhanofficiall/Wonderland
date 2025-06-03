import React, { useState } from 'react';
import { Text, Alert, Platform, TextInput, Pressable, StyleSheet, View } from 'react-native';
import DatePickerIcon from '../assets/_PayRoll/DatePicker';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import DateTimePicker from '@react-native-community/datetimepicker';
const WL_DatePicker = ({ Title, setDateDisplay }: any) => {
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState(new Date());

    const showPicker = () => {
        setOpen(true);
    };
    const display = () => {
        if (Date == null) {
            return <Text></Text>;
        } else if (open == false) {
            return <Text>{date.toLocaleDateString()}</Text>;
        } else if (open == true) {
            return <Text>{date.toLocaleDateString()}</Text>;
        }
    };



    const onChange = (event, value) => {
        console.log(value, '------<<');
        setOpen(false); // Hide the picker immediately
        setDate(value);
        setDateDisplay(value);
        // if (Platform.OS === 'android') {
        //     setOpen(false);
        // }
    };
    return (
        <View style={styles.inputEmail}>
            {open && (
                <DateTimePicker
                    value={date}
                    mode={'date'}
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    is24Hour={false}
                    onChange={onChange}
                //  style={styles.datePicker}
                />
            )}
            <Text style={styles.titleText}>{Title}</Text>
            <View style={styles.inputStyle}>
                <View style={styles.f4}>
                    <Text style={styles.placeHolderTxt}> {display()}</Text>
                </View>
                <Pressable
                    onPress={() => showPicker()}
                    style={styles.h}>
                    <DatePickerIcon />
                </Pressable>

            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    h: { flex: 1, alignItems: 'flex-end', paddingRight: rfSpacing.s, },
    f4: { flex: 4 },
    titleText: {
        fontSize: rfSpacing.xl,
        marginVertical: rfSpacing.s,
        color: colors.WL_HeadingColor,
        fontWeight: 'bold'
    },
    inputEmail: {
        marginHorizontal: rfSpacing['4xl'],

    },
    placeHolderTxt: {
        fontSize: rfSpacing.xl,
        color: colors.WL_DescLightGray,
        fontWeight: 'bold'

    },
    inputStyle: {
        backgroundColor: colors.PR_InputClor,
        borderRadius: rfSpacing.s,
        paddingLeft: rfSpacing.s,
        paddingVertical: rfSpacing.xxl,
        flexDirection: 'row'
    },
});

export default WL_DatePicker;
