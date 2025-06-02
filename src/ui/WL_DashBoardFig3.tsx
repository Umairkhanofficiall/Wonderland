import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

const WL_DashBoardFig3 = ({ CircleIcon, title, digit, bgColor }: any) => {
  return (

    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.digitStyle}>{digit}</Text>
      </View>
      <View style={{ flex: 3 }}>
        <Text style={styles.titleStyle}>{title}</Text>
      </View>
    </View>


  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.WL_Primary,
    backgroundColor: "#F5FAFF",
    borderRadius: rfSpacing.m,
    paddingVertical: rfSpacing.l,
    alignItems: "center",
    flexDirection: 'row'
  },
  digitStyle: {
    fontWeight: 'bold',
    color: colors.WL_Primary,
    fontSize: rfSpacing['4xl'],
    textAlign: 'center'
  },
  titleStyle: {
    color: colors.WL_Primary,
    fontSize: rfSpacing.xxl,
    textAlign: 'center'
  },


});

export default WL_DashBoardFig3;



