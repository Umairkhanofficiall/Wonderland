import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import EmailIcon from '../assets/_Login/EmailIcon';
import rfSpacing from '../theme/rfSpacing';
import colors from '../theme/colors';
import { Switch } from 'react-native-switch';

const WL_IconInputSwitch = ({ LeftIcon, val, valChange, keyboardType, state, setState, isEditAble, placeholder }: any) => {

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

            <Switch
                value={val}
                onValueChange={valChange}
                //   disabled={false}
                //  activeText={'On'}
                //  inActiveText={'Off'}
                circleSize={rfSpacing['4xl']}
                // barHeight={1}
                //     circleBorderWidth={3}
                backgroundActive={colors.WL_BorderColor}
                //     backgroundInactive={'gray'}
                circleActiveColor={colors.WL_Primary}
                //    circleInActiveColor={'#000000'}
                changeValueImmediately={true} // if rendering inside circle, change state immediately or wait for animation to complete
                //    innerCircleStyle={{ alignItems: "center", justifyContent: "center" }} // style for inner animated circle for what you (may) be rendering inside the circle
                //    outerCircleStyle={{}} // style for outer animated circle
                renderActiveText={false}
                renderInActiveText={false}
            //    switchLeftPx={2} // denominator for logic when sliding to TRUE position. Higher number = more space from RIGHT of the circle to END of the slider
            //    switchRightPx={2} // denominator for logic when sliding to FALSE position. Higher number = more space from LEFT of the circle to BEGINNING of the slider
            //     switchWidthMultiplier={2} // multiplied by the `circleSize` prop to calculate total width of the Switch
            //      switchBorderRadius={30} // Sets the border Radius of the switch slider. If unset, it remains the circleSize.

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

export default WL_IconInputSwitch;
