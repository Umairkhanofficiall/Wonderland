import React from 'react';
import { Alert, Pressable, View } from 'react-native';
import ArrowIcon from '../assets/_PayRoll/ArrowIcon';
import Pay_CardMenuItem from './Pay_CardMenuItem';
import Pay_MiniTitle from './Pay_MiniTitle';
import styles from '../screens/Auth/styles';
const Pay_MenuItem = ({ IconComponent, title, pressFun }: any) => {
  return (
    <Pressable onPress={pressFun}>
      <Pay_CardMenuItem>
        <View style={styles.ParentMenuItem}>

          {IconComponent && <IconComponent />}
        </View>
        <View style={styles.F1_FD_R}>
          <View style={styles.f2_AI_C_JC_C}>
            <Pay_MiniTitle
              Title={title}
            />
          </View>
          <View style={styles.f1_AI_C_JC_C}>
            <View
              style={styles.AI_C}>
              <ArrowIcon />
            </View>
          </View>
        </View>
      </Pay_CardMenuItem>
    </Pressable>
  );
};


export default Pay_MenuItem;
