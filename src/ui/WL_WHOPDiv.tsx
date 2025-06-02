import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import EmailIcon from '../assets/_Login/EmailIcon';
import { View } from 'react-native-animatable';
import ArrowRightIcon from '../assets/_DashBoard/ArrowRightIcon';

const WL_WHOPDiv = ({ Title, Description, PressFun }: any) => {
  return (
    <Pressable
      onPress={() => PressFun()}
      style={{
        flexDirection: "row",
        borderRadius: rfSpacing.s,
      //  paddingVertical: rfSpacing.m,
        paddingLeft: rfSpacing.m,
        marginHorizontal: rfSpacing['4xl'],
        marginTop: rfSpacing.xl,
     //   
        backgroundColor: colors.WL_White,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
      }}>
      <View style={{ flex: 9 }}>
        <View style={{ flex: 1, paddingTop: rfSpacing.xl }}>
          <Text style={{
            fontSize: rfSpacing.xxl,
            color: colors.WL_Primary,
            fontWeight: 'bold'
          }}>{Title}</Text>
        </View>
        <View style={{ flex: 1, paddingTop: rfSpacing.xs ,paddingBottom:rfSpacing.m}}>
          <Text style={{
            fontSize: rfSpacing.l,
            color: colors.WL_DescLightGray,
            fontWeight: '600'
          }}>{Description}</Text>
        </View>

      </View>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ArrowRightIcon />
      </View>



    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonBgStyle: {
    backgroundColor: colors.WL_Primary,
    marginHorizontal: rfSpacing['4xl'],
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rfSpacing.m,
  },
  buttonTextStyle: {
    fontSize: rfSpacing.xxl,
    fontWeight: '400',
    paddingVertical: rfSpacing.l,
    color: colors.white,
  },
});

export default WL_WHOPDiv;
