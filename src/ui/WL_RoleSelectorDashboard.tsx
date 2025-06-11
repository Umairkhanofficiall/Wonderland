import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import rfSpacing from '../theme/rfSpacing';
import colors from '../theme/colors';
const WL_RoleSelectorDashBoard = ({ selectedRole, setSelectedRole }: any) => {
    return (
        <View style={styles.container}>
            {/* Toggle Buttons */}
            <View style={styles.toggleContainer}>
                <TouchableOpacity
                    style={[
                        styles.toggleButton,
                        selectedRole === 'User' && styles.selectedButton
                    ]}
                    onPress={() => setSelectedRole('User')}
                >
                    <Text style={[
                        styles.toggleText,
                        selectedRole === 'User' && styles.selectedText
                    ]}>
                        User Roles
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.toggleButton,
                        selectedRole === 'Admin' && styles.selectedButton
                    ]}
                    onPress={() => setSelectedRole('Admin')}
                >
                    <Text style={[
                        styles.toggleText,
                        selectedRole === 'Admin' && styles.selectedText
                    ]}>
                        Permissions
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        //   marginTop: 100,
        marginTop: rfSpacing['4xl']
    },
    toggleContainer: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: colors.WL_BorderColor,
        borderRadius: rfSpacing['4xl'],
        overflow: 'hidden',
        marginBottom: rfSpacing.xxl,
    },
    toggleButton: {
        paddingVertical: rfSpacing.s,
        paddingHorizontal: rfSpacing['5xl'],
        backgroundColor: colors.WL_White,
    },
    selectedButton: {
        backgroundColor: colors.WL_Primary,
        borderRadius: rfSpacing['4xl'],
    },
    toggleText: {
        fontSize: rfSpacing.xl,
        color: colors.WL_HeadingColor,
    },
    selectedText: {
        color: colors.WL_White,
        fontWeight: 'bold',
    },

});

export default WL_RoleSelectorDashBoard;
