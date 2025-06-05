import React from 'react';
import { Text, Image, TextInput, Pressable, StyleSheet, View } from 'react-native';
import Pay_Heading from './Pay_Heading';
import styles from '../screens/Auth/styles';
import MenuIcon from '../assets/_Header/MenuIcon';
import NotificationIcon from '../assets/_Header/NotificationIcon';
import ThemeIcon from '../assets/_Header/ThemeIcon';
import rfSpacing from '../theme/rfSpacing';
const WL_Header = ({ heading, MenuPress, NotificationPress, ThemePress }: any) => {
    return (
        <View style={styles.HeaderDiv}>
            <View style={styles.FD_R}>
                <Pressable
                    style={styles.fhalf}
                    onPress={() => MenuPress()}
                >
                    <MenuIcon />
                </Pressable>


                <View style={styles.WLHeaderCenterDiv}>
                    <Pay_Heading Title={heading} />
                </View>
                <View
                    style={styles.F1_FD_R} >
                    <Pressable
                        onPress={() => NotificationPress()}
                        style={styles.f1_AI_FE}>
                        <NotificationIcon />
                    </Pressable>
                    <Pressable
                        onPress={() => ThemePress()}
                        style={styles.f1_AI_FE}>
                        <ThemeIcon />
                    </Pressable>


                </View>

            </View>


        </View>
    );
};



export default WL_Header;



