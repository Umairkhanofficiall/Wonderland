import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    Image,
    View,
    Alert,
    Text,
} from 'react-native';
import ScroolAuth from '../../../../ui/ScrollAuth';
import { DrawerActions } from '@react-navigation/native';
import styles from '../../../Auth/styles';
import WL_Header from '../../../../ui/WL_Header';
import WL_DashBoardFig2 from '../../../../ui/WL_DashBoardFig2';
import CompleteIcon from '../../../../assets/_DashBoard/CompleteIcon';
import PendingIcon from '../../../../assets/_DashBoard/PendingIcon';
import WL_ListHeader from '../../../../ui/WL_ListHeader';
import { FlatList } from 'react-native-gesture-handler';
import WL_PrimaryButtonHollow from '../../../../ui/WL_PrimaryButtonHollow';
import ArrowRightIcon from '../../../../assets/_DashBoard/ArrowRightIcon';
import rfSpacing from '../../../../theme/rfSpacing';
import colors from '../../../../theme/colors';
import WL_DashBoardFig3 from '../../../../ui/WL_DashBoardFig3';
import WL_DashBoardFilterBtns from '../../../../ui/WL_DashBoardFilterBtns';
const TodayTaskData = [
    {
        id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
        type: 'OutBound QC',
        status: "Completed",
        orderNo: 'Order Number 1',
        vehicalNo: 'Vehical Number 1',
        controller: 'Controller  1',
        item: 'Item Number 1',
    },
    {
        id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
        type: 'OutBound QC',
        status: "Completed",
        orderNo: 'Order Number 2',
        vehicalNo: 'Vehical Number 2',
        controller: 'Controller  2',
        item: 'Item Number 2',
    },
    {
        id: '58694a0f-3da1-471f-bd96-145571e29d72',
        type: 'OutBound QC',
        status: "Completed",
        orderNo: 'Order Number 3',
        vehicalNo: 'Vehical Number 3',
        controller: 'Controller  3',
        item: 'Item Number 3',
    },
];



const renderItemOrders = ({ item }) => {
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
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontSize: rfSpacing.xxl,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>Type: {item.type}</Text>
                </View>
                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                    <Text style={{
                        fontSize: rfSpacing.l,
                        color: colors.WL_HeadingColor,
                        //  paddingVertical: rfSpacing.l,
                        fontWeight: 'bold'
                    }}>Status: {item.status}</Text>
                </View>

            </View>
            <View style={{ flexDirection: "row" }}>
                <View style={{ flex: 6, }}>
                    <View>
                        <Text style={{
                            fontSize: rfSpacing.xl,
                            color: colors.WL_Primary,
                            paddingVertical: rfSpacing.l,
                            fontWeight: 'bold'
                        }}>Order No: {item.type}</Text>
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

export const WH_Production= ({ navigation }: any) => {
    return (
        <ScroolAuth>
            <WL_Header
                heading={'Production'}
                MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                NotificationPress={() => Alert.alert('NotificationPress')}
                ThemePress={() => Alert.alert('ThemePress')}
            />
            {/* <FlatList
        data={TodayTaskData}
        keyExtractor={item => item.id}
        renderItem={renderItemOrders}
      /> */}





        </ScroolAuth>
    );
};


