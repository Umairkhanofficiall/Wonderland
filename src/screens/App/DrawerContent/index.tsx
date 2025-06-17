import React, { useContext, useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Pressable,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Text,
  Alert,
} from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import NotificationIcon from '../../../assets/_Header/NotificationIcon';
import ViewScrool from '../../../ui/ViewScroll';
import EcomContext from '../../../contextApi/DataProvider';
import ShowToast from '../../../ui/Toast';

import colors from '../../../theme/colors';

import rfSpacing from '../../../theme/rfSpacing';
import DashBoardIconAC from '../../../assets/_BottomTab/DashBoardIconAC';
import WMSDashBoardIcon from '../../../assets/_SideDrawer/WMSDashBoardIcon';
import OrdersAC from '../../../assets/_BottomTab/OrdersAC';
import ReportAC from '../../../assets/_BottomTab/ReportAC';
import ThemeBlueIcon from '../../../assets/_SideDrawer/ThemeBlueIcon';
import SettingsIcon from '../../../assets/_SideDrawer/SettingsIcon';
import HelpIcon from '../../../assets/_SideDrawer/HelpIcon';
import LogOutIcon from '../../../assets/_SideDrawer/LogOutIcon';

export function DrawerContent(props) {
  const { UserAuthentic, setUserAuthentic } = useContext(EcomContext);
  const [selectedId, setselectedId] = useState(0);
  //const [selectedIds, setselectedIds] = useState(false);


  return (
    <ViewScrool>
      <StatusBar barStyle="dark-content" translucent={false} />
      <View {...props}>
        <View style={styles.container}>
          {/* Profile Section */}
          <Pressable
            onPress={() => props.navigation.navigate('ProfileStackNavigator')}
            style={styles.profileSection}>
            <Image
              source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
              style={styles.profileImage}
            />


            <Text style={styles.name}>Wade Warren</Text>
            <Text style={styles.email}>willie.jennings@example.com</Text>
          </Pressable>

          {/* Menu Items */}
          <TouchableOpacity style={styles.item}
            onPress={() => props.navigation.navigate('Warehouse')}>
            <DashBoardIconAC />
            <Text style={styles.label}>Warehouse management system</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}
            onPress={() => props.navigation.navigate('DashBoardMain')}>
            <DashBoardIconAC />
            <Text style={styles.label}>User roles and Permissions</Text>
          </TouchableOpacity>





          <TouchableOpacity style={styles.item}
            onPress={() => props.navigation.navigate('WMSDashboard')}>
            <WMSDashBoardIcon />
            <Text style={styles.label}>WMS Dashboard</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}
            onPress={() => Alert.alert('Orders')}
          //   onPress={() => props.navigation.navigate('Orders')}
          >
            <OrdersAC />
            <Text style={styles.label}>Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}
            onPress={() => Alert.alert('Report')}
          // onPress={() => props.navigation.navigate('Report')}
          >
            <ReportAC />
            <Text style={styles.label}>Report</Text>
          </TouchableOpacity>

          <View style={styles.divider} />


          <TouchableOpacity style={styles.item} onPress={() => Alert.alert('Mode')}>
            <ThemeBlueIcon />
            <Text style={styles.label}>Dark Mode</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={() => Alert.alert('Settings')}>
            <SettingsIcon />
            <Text style={styles.label}>Settings</Text>
          </TouchableOpacity>


          <TouchableOpacity style={styles.item} onPress={() => Alert.alert('Help and Support')}>
            <HelpIcon />
            <Text style={styles.label}>Help and Support</Text>
          </TouchableOpacity>

          {/* <View style={styles.divider} /> */}

          {/* Logout */}
          <TouchableOpacity
            onPress={() => setUserAuthentic(false)}
            style={styles.logout}>
            {/* <Icon name="logout" size={20} color="red" /> */}
            <LogOutIcon />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>


      </View>

    </ViewScrool>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // marginTop: rfSpacing['4xl'],
    // backgroundColor: colors.WL_White,
    // borderTopRightRadius: 30,
    //  borderBottomRightRadius: 30,
    //  overflow: 'hidden',
  },
  profileSection: {
    // alignItems: 'center',
    paddingHorizontal: rfSpacing['4xl'],
    paddingVertical: rfSpacing['5xl'],
    backgroundColor: colors.WL_blueish,
    // borderTopRightRadius: 30,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  editIcon: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: colors.WL_White,
    padding: 4,
    borderRadius: 12,
    elevation: 3,
  },
  name: {
    fontSize: rfSpacing.xxl,
    fontWeight: 'bold',
    marginTop: rfSpacing.s,
  },
  email: {
    fontSize: rfSpacing.l,
    color: colors.WL_DescLightGray,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: rfSpacing.l,
    paddingHorizontal: rfSpacing.xxl,
  },
  label: {
    marginLeft: rfSpacing.l,
    fontSize: rfSpacing.xl,
    color: colors.WL_HeadingColor,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: rfSpacing.l,
    // marginHorizontal: 20,
  },
  logout: {
    flexDirection: 'row',
    // backgroundColor: "green",
    // alignItems: 'center',
    // height:'auto',
    flex: 1,
    padding: rfSpacing.xxl,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  logoutText: {
    color: colors.WL_Red,
    marginLeft: rfSpacing.xl,
    fontSize: rfSpacing.xl,
  },


});
