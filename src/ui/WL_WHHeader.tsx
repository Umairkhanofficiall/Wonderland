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
const WL_WHHeader = ({ heading, backPress }: any) => {
    return (
        <View style={{
            flexDirection: 'row',
            backgroundColor: colors.WL_Primary,
            paddingVertical: rfSpacing.l
        }}>
            <View style={styles.f1nHalf_AI_FE}>
                <InventoryHeaderIcon />
            </View>
            <View style={styles.F8_ML_M}>
                <Text style={styles.FS_XXL_C_W_FW_6}>{heading}</Text>
            </View>
            <Pressable
                onPress={() => backPress()}
                style={styles.F1nHalf}>
                <BackHeaderIcon />
            </Pressable>
        </View>
    );
};



export default WL_WHHeader;



