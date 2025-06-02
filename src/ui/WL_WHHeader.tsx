import React from 'react';
import { Text, Image, TextInput, Pressable, StyleSheet, View } from 'react-native';
import Pay_Heading from './Pay_Heading';
import styles from '../screens/Auth/styles';
import MenuIcon from '../assets/_Header/MenuIcon';
import NotificationIcon from '../assets/_Header/NotificationIcon';
import ThemeIcon from '../assets/_Header/ThemeIcon';
import colors from '../theme/colors';
import InventoryHeaderIcon from '../assets/_DashBoard/InventoryHeaderIcon';
import BackHeaderIcon from '../assets/_DashBoard/BackHeaderIcon';
import rfSpacing from '../theme/rfSpacing';
const WL_WHHeader = ({ heading,backPress}: any) => {
    return (
      <View style={{
                flexDirection: 'row',
                backgroundColor: colors.WL_Primary,
                paddingVertical: rfSpacing.l
            }}>
                <View style={{ flex: 1.5, alignItems: "flex-end" }}>
                    <InventoryHeaderIcon />
                </View>
                <View style={{ flex: 8, marginLeft: rfSpacing.m }}>
                    <Text style={{
                        fontSize: rfSpacing.xxl,
                        color: colors.WL_White,

                    }}>{heading}</Text>
                </View>
                <Pressable
                onPress={()=>backPress()}
                style={{ flex: 1.5, }}>
                    <BackHeaderIcon />
                </Pressable>
            </View>
    );
};



export default WL_WHHeader;



