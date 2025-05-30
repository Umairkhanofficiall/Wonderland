import { View, Text, StatusBar } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';

const Screen = ({ children }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ backgroundColor: colors.WL_White, flex: 1, }}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={statusBarColor = colors.WL_HeaderBG} />
      {children}
    </View>

  );
};

export default Screen;


{/*   <StatusBar
        barStyle={barStyle = 'light-content'}
        backgroundColor={statusBarColor='#3041A9'}
      /> */}