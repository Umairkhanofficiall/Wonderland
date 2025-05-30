import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import ThemeIcon from '../assets/_Header/ThemeIcon';
import MenuIcon from '../assets/_Header/MenuIcon';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import MenuIconWhite from '../assets/_Header/MenuIconWhite';
import ThemeIconWhite from '../assets/_Header/ThemeIconWhite';
import ProfileEditIcon from '../assets/_Header/ProfileEditIcon';

const WL_HeaderProfile = ({ title,MenuPress,ThemePress}:any) => {
    return (
       <View style={styles.container}>
      <StatusBar backgroundColor='#0B6FD1' barStyle="light-content" />

      {/* Blue Header */}
      <View style={styles.header}>
        <TouchableOpacity  onPress={() => MenuPress()}>
          <MenuIconWhite />
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
      <TouchableOpacity  onPress={() => ThemePress()}>
          <ThemeIconWhite />
        </TouchableOpacity>
      </View>

      {/* Profile Image - Overlapping */}
      <View style={styles.profileSection}>
        <View style={styles.avatarWrapper}>
          <Image
            source={{
              uri: 'https://randomuser.me/api/portraits/men/1.jpg',
            }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editAvatar}>
            <ProfileEditIcon />
            {/* <Icon name="pencil" size={14} color="#007bff" /> */}
          </TouchableOpacity>
        </View>
        <View style={styles.nameRow}>
          <Text style={styles.name}>Wade Warren</Text>
          <TouchableOpacity>
            {/* <Icon name="pencil-outline" size={18} color="#333" /> */}
          </TouchableOpacity>
        </View>
      </View>
    </View>
    );
};

const styles = StyleSheet.create({
 container: {
    backgroundColor: colors.WL_White,
  //  paddingHorizontal:20,
 //   borderBottomLeftRadius: 20,
  //  borderBottomRightRadius: 20,
    // paddingBottom: 20,
    // shadowColor: '#000',
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    // elevation: 4,
  },
  header: {
    backgroundColor: colors.WL_Primary,
    height: rfSpacing['1.5HV'],
    borderBottomLeftRadius: rfSpacing.xxl,
    borderBottomRightRadius: rfSpacing.xxl,
    paddingHorizontal: rfSpacing['4xl'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.WL_White,
    fontSize: rfSpacing['4xl'],
    fontWeight: '600',
  },
  profileSection: {
    alignItems: 'center',
    marginTop: -rfSpacing['6xl'], // <-- key to overlap
  },
  avatarWrapper: {
    position: 'relative',
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: colors.WL_White,
  },
  editAvatar: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    elevation: 2,
  },
  nameRow: {
    flexDirection: 'row',
   // alignItems: 'center',
    marginTop: rfSpacing.m,
    gap: 8,
  },
  name: {
    fontSize: rfSpacing.xl,
    fontWeight: 'bold',
    color: colors.WL_HeadingColor,
  },
});

export default WL_HeaderProfile;



