import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
  Pressable,
} from 'react-native';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

const WL_DashBoardFilterBtns = ({ title, }: any) => {
  const [selectedBtn, setselectedBtn] = useState('All');
  const selection = (type) => {
    setselectedBtn(type);
  }
  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => selection('All')}
        style={selectedBtn == 'All' ? styles.btnWrap : styles.btnWrapLight}>
        <Text style={selectedBtn == 'All' ? styles.digitStyle : styles.digitStyleBlue}>All</Text>
      </Pressable>

      <Pressable
        onPress={() => selection('Rejected')}
        style={selectedBtn == 'Rejected' ? styles.btnWrap : styles.btnWrapLight}>
        <Text style={selectedBtn == 'Rejected' ? styles.digitStyle : styles.digitStyleBlue}>Rejected</Text>
      </Pressable>

      <Pressable
        onPress={() => selection('Pending')}
        style={selectedBtn == 'Pending' ? styles.btnWrap : styles.btnWrapLight}>
        <Text style={selectedBtn == 'Pending' ? styles.digitStyle : styles.digitStyleBlue}>Pending</Text>
      </Pressable>
    </View>


  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    flexDirection: 'row',
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing['4xl'],
    gap: 5,
  },
  btnWrap: {
    flex: 1,
    paddingVertical: rfSpacing.s,
    backgroundColor: colors.WL_Primary,
    borderRadius: rfSpacing.xxl,
  },
  btnWrapLight: {
    flex: 1,
    paddingVertical: rfSpacing.s,
    backgroundColor: "#E0F0FF",
    borderRadius: rfSpacing.xxl,
  },
  digitStyle: {
    // fontWeight: 'bold',
    color: colors.WL_White,
    fontSize: rfSpacing.xl,
    textAlign: 'center'
  },
  digitStyleBlue: {
    // fontWeight: 'bold',
    color: colors.WL_Primary,
    fontSize: rfSpacing.xl,
    textAlign: 'center'
  },

});

export default WL_DashBoardFilterBtns;



