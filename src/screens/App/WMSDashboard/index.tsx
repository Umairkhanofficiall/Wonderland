import React, { useState, useContext, useEffect, useRef } from 'react';
import { Alert, View, Text, FlatList } from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import { DrawerActions } from '@react-navigation/native';
import WL_Header from '../../../ui/WL_Header';
import Screen from '../../../ui/Screen';
import ThemeIcon from '../../../assets/_Header/ThemeIcon';
import colors from '../../../theme/colors';
import rfSpacing from '../../../theme/rfSpacing';
import BoxIcon from '../../../assets/_Header/BoxIcon';
import WL_DashBoardFig1 from '../../../ui/WL_DashBoardFig1';
import styles from '../../Auth/styles';
import Pay_Heading from '../../../ui/Pay_Heading';
import WL_ListHeader from '../../../ui/WL_ListHeader';
import ShipmentIcon from '../../../assets/_Header/ShipmentIcon';
import LowStockIcon from '../../../assets/_Header/LowStockIcon';
import ScroolAuth from '../../../ui/ScrollAuth';
import WL_PrimaryButton from '../../../ui/WL_PrimaryButton';
import WL_PrimaryButtonHollow from '../../../ui/WL_PrimaryButtonHollow';
export const WMSDashBoardMain = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  //console.log(Data, "--->>");

  const LowStockData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      itemName: 'First Item',
      category: 'First Category',
      currentCount: '5',
      minimumCount: '10',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      itemName: 'Sencond Item',
      category: 'Sencond Category',
      currentCount: '3',
      minimumCount: '10',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      itemName: 'Third Item',
      category: 'Third Category',
      currentCount: '1',
      minimumCount: '10',
    },
  ];

  const RecentActivityData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      taskName: 'First Recieved',
      category: 'First Category',
      byWho: 'Some Name 1',
      time: '10:30 AM',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      taskName: 'Second Sent',
      category: 'Second Category',
      byWho: 'Some Name 2',
      time: '10:30 AM',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      taskName: 'Third Recieved',
      category: 'Third Category',
      byWho: 'Some Name 3',
      time: '10:30 AM',
    },
  ];


  const renderItemLowStock = ({ item }) => {
    return (
      <View style={{
        //  flexDirection: "row",
        borderRadius: rfSpacing.s,
        padding: rfSpacing.m,
        marginHorizontal: rfSpacing['4xl'],
        marginTop: rfSpacing.xl,
        backgroundColor: colors.WL_White,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
      }}>
        <View>
          <Text style={{
            fontSize: rfSpacing.xl,
            color: colors.WL_Primary,
            paddingVertical: rfSpacing.l,
            fontWeight: 'bold'
          }}>{item.itemName}</Text>
        </View>
        <View style={{ flexDirection: "row", flex: 1 }}>
          <View style={{ flex: 2 }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_DescLightGray,
              fontWeight: 'bold'
            }}>Category: {item.category}</Text>

          </View>
          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_Red,
              fontWeight: 'bold'
            }}>Low stock item</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", flex: 1 }}>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_DescLightGray,
              fontWeight: 'bold'
            }}>Current: {item.currentCount}</Text>

          </View>
          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_DescLightGray,
              fontWeight: 'bold'
            }}>Minimum: {item.minimumCount}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderItemRecentActivity = ({ item }) => {
    return (
      <View style={{
        borderRadius: rfSpacing.s,
        padding: rfSpacing.m,
        marginHorizontal: rfSpacing['4xl'],
        marginTop: rfSpacing.xl,
        backgroundColor: colors.WL_White,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
      }}>
        <View style={{ flexDirection: "row", flex: 1 }}>
          <View style={{ flex: 2 }}>
            <Text style={{
              fontSize: rfSpacing.xl,
              color: colors.WL_Primary,
              paddingVertical: rfSpacing.l,
              fontWeight: 'bold'
            }}>{item.taskName}</Text>
          </View>
          <View style={{ flex: 1, alignItems: 'flex-end' }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_HeadingColor,
              paddingVertical: rfSpacing.l,
              fontWeight: 'bold'
            }}>{item.time}</Text>
          </View>

        </View>
        <View style={{ flexDirection: "row", flex: 1 }}>
          <View style={{ flex: 2 }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_DescLightGray,
              fontWeight: 'bold'
            }}>{item.category}</Text>

          </View>
        </View>

        <View style={{ flexDirection: "row", flex: 1 }}>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: rfSpacing.l,
              color: colors.WL_DescLightGray,
              fontWeight: 'bold'
            }}>By: {item.byWho}</Text>

          </View>

        </View>
      </View>
    );
  };

  return (
    <ScroolAuth>
      <WL_Header
        heading={'WMS Dashboard'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        //   MenuPress={() => Alert.alert('MenuPress')}
        NotificationPress={() => navigation.navigate('Notifications')}
        ThemePress={() => Alert.alert('ThemePress')}
      />
      <View style={styles.FD_R_MH_4_MT_4_G_5}>
        <WL_DashBoardFig1
          CircleIcon={BoxIcon}
          title={"Total Inventory"} digit={4600}
          bgColor={'#DFE7FF'} />
        <WL_DashBoardFig1
          CircleIcon={ShipmentIcon}
          title={"Shipments Total"}
          digit={24}
          bgColor={'#E4F8E9'}
        />
        <WL_DashBoardFig1
          CircleIcon={LowStockIcon}
          title={"Low Stock Items"}
          digit={3}
          bgColor={'#FAE4E6'}
        />
      </View>

      <WL_ListHeader title={'Low Stock Alerts'} pressFun={() => Alert.alert('get list')} />

      <FlatList
        data={LowStockData}
        keyExtractor={item => item.id}
        renderItem={renderItemLowStock}
      />

      <WL_ListHeader title={'Recent Activity'} pressFun={() => Alert.alert('get list')} />

      <FlatList
        data={RecentActivityData}
        keyExtractor={item => item.id}
        renderItem={renderItemRecentActivity}
      />
      <View style={styles.MV_L}>
        <WL_PrimaryButtonHollow
          Title={'Load More Checks'}
          PressFun={() => Alert.alert('Fetch More')}
        />
      </View>

      {/* shipment activity btn like */}
      <View style={styles.ListHeaderContainer}>
        <View style={styles.f1_AI_C}>
          <Text style={styles.ListHeaderTxtL}>Shipment Activity Last 5 Months</Text>
        </View>

      </View>

    </ScroolAuth>
  );
};
