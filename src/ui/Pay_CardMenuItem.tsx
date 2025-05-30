import React from 'react';
import { Text, Pressable, Dimensions, StyleSheet, View } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

const windowwidth = Dimensions.get('window').width;
const Pay_CardMenuItem = ({ children }: any) => {
    return (
        <View
            style={styles.BgStyle}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    BgStyle: {
        backgroundColor: colors.PR_White,
        marginVertical: rfSpacing.s,
        marginRight: rfSpacing.s,
        borderRadius: rfSpacing.m,
        width: windowwidth / 2.3,
        height: windowwidth / 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        // Android shadow
        elevation: 4,
    },
});

export default Pay_CardMenuItem;
