import React from 'react';
import { Text, Image, TextInput, Pressable, StyleSheet, View } from 'react-native';
import Pay_Heading from './Pay_Heading';
import styles from '../screens/Auth/styles';
import MenuIcon from '../assets/_Header/MenuIcon';
import NotificationIcon from '../assets/_Header/NotificationIcon';
import ThemeIcon from '../assets/_Header/ThemeIcon';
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


                <View style={{ flex: 3, alignItems: "center", justifyContent: 'flex-end' }}>
                    <Pay_Heading Title={heading} />
                </View>
                <View
                    style={styles.F1_FD_R} >
                    <Pressable
                        onPress={() => NotificationPress()}
                        style={{ flex: 1, alignItems: 'flex-end', }}>
                        <NotificationIcon />
                    </Pressable>
                    <Pressable
                        onPress={() => ThemePress()}
                        style={{ flex: 1, alignItems: 'flex-end', }}>
                        <ThemeIcon />
                    </Pressable>


                </View>

            </View>


        </View>
    );
};



export default WL_Header;



