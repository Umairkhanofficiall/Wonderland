import React from 'react';
import { View, StatusBar, Dimensions } from 'react-native';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import Logo from '../assets/_Login/LogoSVG';
const windowwidth = Dimensions.get('window').width;
const windowheight = Dimensions.get('window').height;
import LottieView from 'lottie-react-native';
const Splash = () => {
  return (
    <View
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        //    zIndexv1,
      }}>
      <StatusBar translucent backgroundColor="transparent" />
      {/* <View style={{ height: windowheight / 4, width: windowwidth }}>
        <Logo />
      </View> */}
      <LottieView
        style={{ width: '70%', height: '70%' }}
        autoPlay
        source={require('../assets/_Splash/TTP - Logo Animation_opt.json')}
      />

    </View>
  );
};

export default Splash;
