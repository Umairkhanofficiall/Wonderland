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
import WL_DashBoardFig2 from '../../../ui/WL_DashBoardFig2';
import ArrowRightIcon from '../../../assets/_DashBoard/ArrowRightIcon';
import CompleteIcon from '../../../assets/_DashBoard/CompleteIcon';
import PendingIcon from '../../../assets/_DashBoard/PendingIcon';
export const DashBoardMain = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  //console.log(Data, "--->>");

  const TodayTaskData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      itemName: 'First Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      itemName: 'Sencond Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      itemName: 'Third Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
  ];

  const RecentChecksData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      itemName: 'First Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      itemName: 'Sencond Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      itemName: 'Third Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
  ];

  const renderItemTodayTask = ({ item }) => {
    return (
      <View style={{
        //  flexDirection: "row",
        borderRadius: rfSpacing.s,
        paddingVertical: rfSpacing.m,
        paddingLeft: rfSpacing.m,
        marginHorizontal: rfSpacing['4xl'],
        marginTop: rfSpacing.xl,
        backgroundColor: colors.WL_White,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
      }}>
        <View style={{ flexDirection: "row" }}>
          <View style={{ flex: 6, }}>
            <View>
              <Text style={{
                fontSize: rfSpacing.xl,
                color: colors.WL_Primary,
                paddingVertical: rfSpacing.l,
                fontWeight: 'bold'
              }}>{item.time} - {item.itemName}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flex: 2 }}>
                <Text style={{
                  fontSize: rfSpacing.l,
                  color: colors.WL_DescLightGray,
                  fontWeight: 'bold'
                }}>Batch: {item.Batch} Storage: {item.storageNumber}</Text>

              </View>

            </View>
          </View>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ArrowRightIcon />
          </View>
        </View>

      </View>
    );
  };

  const renderItemRecentChecks = ({ item }) => {
    return (
      <View style={{
        //  flexDirection: "row",
        borderRadius: rfSpacing.s,
        paddingVertical: rfSpacing.m,
        marginHorizontal: rfSpacing['4xl'],
        marginTop: rfSpacing.xl,
        backgroundColor: colors.WL_White,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
      }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}></View>
          <View style={{ flex: 5 }}>
            <View>
              <Text style={{
                fontSize: rfSpacing.xl,
                color: colors.WL_Primary,
                paddingVertical: rfSpacing.l,
                fontWeight: 'bold'
              }}>{item.time} - {item.itemName}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flex: 2 }}>
                <Text style={{
                  fontSize: rfSpacing.l,
                  color: colors.WL_DescLightGray,
                  fontWeight: 'bold'
                }}>Batch: {item.Batch} Storage: {item.storageNumber}</Text>
              </View>
            </View>

          </View>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ArrowRightIcon />
          </View>
        </View>


      </View>
    );
  };

  return (
    <ScroolAuth>
      <WL_Header
        heading={'Dashboard'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        //   MenuPress={() => Alert.alert('MenuPress')}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      />
      <View style={styles.FD_R_MH_4_MT_4_G_10}>
        <WL_DashBoardFig2
          CircleIcon={CompleteIcon}
          title={"Completed"} digit={200}
          bgColor={'#DFE7FF'} />
        <WL_DashBoardFig2
          CircleIcon={PendingIcon}
          title={"Pending"}
          digit={4}
          bgColor={'#E4F8E9'}
        />
        {/* <WL_DashBoardFig1
          CircleIcon={LowStockIcon}
          title={"Low Stock Items"}
          digit={3}
          bgColor={'#FAE4E6'}
        /> */}
      </View>

      <WL_ListHeader title={'Todays Tasks'} pressFun={() => Alert.alert('get list')} />

      <FlatList
        data={TodayTaskData}
        keyExtractor={item => item.id}
        renderItem={renderItemTodayTask}
      />

      <WL_ListHeader title={'Recent Checks'} pressFun={() => Alert.alert('get list')} />

      <FlatList
        data={RecentChecksData}
        keyExtractor={item => item.id}
        renderItem={renderItemRecentChecks}
      />
      <View style={styles.MV_L}>
        <WL_PrimaryButtonHollow
          Title={'Load More Checks'}
          PressFun={() => Alert.alert('Fetch More')}
        />
      </View>



    </ScroolAuth>
  );
};
