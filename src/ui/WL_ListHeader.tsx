import React from 'react';
import { Text, Image, TextInput, Pressable, StyleSheet, View } from 'react-native';

import styles from '../screens/Auth/styles';
const WL_ListHeader = ({ title, pressFun }: any) => {
  return (
    <View style={styles.ListHeaderContainer}>
      <View style={styles.f1_JC_C}>
        <Text style={styles.ListHeaderTxtL}>{title}</Text>
      </View>
      <Pressable
        onPress={()=>pressFun()}
        style={styles.f1_AI_C_JC_C}>
        <Text style={styles.ListHeaderTxtR}>view all</Text>
      </Pressable>
    </View>
  );
};



export default WL_ListHeader;



