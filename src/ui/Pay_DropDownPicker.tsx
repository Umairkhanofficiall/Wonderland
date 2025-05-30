import React from 'react';
import { Text, TextInput, Pressable, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import DropDownPicker from 'react-native-dropdown-picker';

const Pay_DropDownPicker = ({
    Title, placeholder, openRM, valueRM,
    itemsRM, setOpenRM, setValueRM,
    setItemsRM, setSelectedItem
}: any) => {
    return (
        <View style={styles.inputEmail}>
            <Text style={styles.titleText}>{Title}</Text>
            <DropDownPicker
                style={styles.inputStyle}
                disableBorderRadius={true}
                listMode="MODAL"

                open={openRM}
                value={valueRM}
                placeholder={placeholder}
                items={itemsRM?.map(option => ({
                    label: option.label,
                    value: option.value,
                }))}
                setOpen={setOpenRM}
                setValue={setValueRM}
                setItems={setItemsRM}
                onSelectItem={item => {
                    //    funCallgetRelationshipMethood();
                    //  Alert.alert('call relationship name');
                    setSelectedItem(item?.value);
                }}

            // onChangeValue={value => {
            // }}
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
        backgroundColor: colors.PR_InputClor,
        width: 'auto',
        borderWidth:0
    },
});

export default Pay_DropDownPicker;
