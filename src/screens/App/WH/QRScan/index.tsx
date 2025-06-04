import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    Image,
    View,
    Alert,
    Linking,
    FlatList,
    Text,
    Pressable,
    TouchableOpacity
} from 'react-native';
import ScroolAuth from '../../../../ui/ScrollAuth';
import { DrawerActions } from '@react-navigation/native';
import styles from '../../../Auth/styles';
import WL_Header from '../../../../ui/WL_Header';
import rfSpacing from '../../../../theme/rfSpacing';
import colors from '../../../../theme/colors';

import QRCodeScanner from 'react-native-qrcode-scanner';
import { RNCamera } from 'react-native-camera';


export const QrScan = ({ navigation }: any) => {

    const onSuccess = (e) => {
        console.log('in success fun', e);
        Linking.openURL(e.data).catch(err =>
            console.error('An error occured', err)
        );
        navigation.goBack(); // Go back to Home after scanning
    };
    return (
        <>
            <WL_Header
                heading={'Scan QR'}
                MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                NotificationPress={() => Alert.alert('NotificationPress')}
                ThemePress={() => Alert.alert('ThemePress')}
            />

            <QRCodeScanner
                onRead={onSuccess}
                //  onRead={onSuccess}
                showMarker={true}
                reactivate={false}
                flashMode={RNCamera.Constants.FlashMode.torch}
                topContent={
                    <View style={{ alignItems: "flex-end", justifyContent: 'flex-end' }}>
                        <Text style={styles.centerText}>
                            Point your camera at a QR code to scan.
                        </Text>
                    </View>
                }
                bottomContent={
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.buttonTouchable}>
                        <Text style={styles.buttonText}>Cancel</Text>
                    </TouchableOpacity>
                }
            />




        </>
    );
};


