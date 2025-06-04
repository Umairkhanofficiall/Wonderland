import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import styles from '../screens/Auth/styles';
const WL_WHMRowSingle = ({ valueL, keyL, }: any) => {

    return (
        <View style={styles.FD_R_M}>
            <View style={styles.F1_FD_R}>
                <View style={{}}>
                    <Text style={styles.WHMListKeyText}>{keyL} </Text>
                </View>
                <View style={styles.f1}>
                    <Text style={styles.WHMListValueText}>{valueL}</Text>
                </View>
            </View>
            {/* <View style={styles.F1_FD_R}>
                <View style={{}}>
                    <Text style={styles.WHMListKeyText}>{keyR} </Text>
                </View>
                <View style={styles.f1}>
                    <Text style={styles.WHMListValueText}>{valueR}</Text>
                </View>
            </View> */}
        </View>
    );
};



export default WL_WHMRowSingle;
