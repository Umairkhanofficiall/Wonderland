import React from 'react';
import { Text, Image, TextInput, Pressable, StyleSheet, View } from 'react-native';

import styles from '../screens/Auth/styles';
import EditIcon from '../assets/_DashBoard/EditIcon';
import ViewEyeIcon from '../assets/_DashBoard/ViewEyeIcon';
const WL_DashBoardHeaderEditable = ({ title, EditStatus, setEditStatus }: any) => {
  return (
    <View style={styles.ListHeaderContainer}>
      <View style={styles.f1_JC_C}>
        <Text style={styles.ListHeaderTxtL}>{title}</Text>
      </View>
      {EditStatus == true ? <Pressable
        onPress={() => setEditStatus(!EditStatus)}
        style={styles.f1_AI_C_JC_C}>
        <EditIcon />
      </Pressable> :
        <Pressable
          onPress={() => setEditStatus(!EditStatus)}
          style={styles.f1_AI_C_JC_C}>
          <ViewEyeIcon />
        </Pressable>

      }




    </View>
  );
};



export default WL_DashBoardHeaderEditable;



