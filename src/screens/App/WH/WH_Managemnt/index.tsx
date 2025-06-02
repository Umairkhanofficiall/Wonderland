import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    Image,
    View,
    Alert,
    FlatList,
    Text,
    Pressable
} from 'react-native';
import ScroolAuth from '../../../../ui/ScrollAuth';
import { DrawerActions } from '@react-navigation/native';
import styles from '../../../Auth/styles';
import WL_Header from '../../../../ui/WL_Header';
import WL_DashBoardFig2 from '../../../../ui/WL_DashBoardFig2';
import CompleteIcon from '../../../../assets/_DashBoard/CompleteIcon';
import PendingIcon from '../../../../assets/_DashBoard/PendingIcon';
import WL_ListHeader from '../../../../ui/WL_ListHeader';
import WL_PrimaryButtonHollow from '../../../../ui/WL_PrimaryButtonHollow';
import ArrowRightIcon from '../../../../assets/_DashBoard/ArrowRightIcon';
import rfSpacing from '../../../../theme/rfSpacing';
import colors from '../../../../theme/colors';
import WL_DashBoardFig3 from '../../../../ui/WL_DashBoardFig3';
import WL_DashBoardFilterBtns from '../../../../ui/WL_DashBoardFilterBtns';
import ThemeIcon from '../../../../assets/_Header/ThemeIcon';
import BackHeaderIcon from '../../../../assets/_DashBoard/BackHeaderIcon';
import InventoryHeaderIcon from '../../../../assets/_DashBoard/InventoryHeaderIcon';
import WL_WHHeader from '../../../../ui/WL_WHHeader';
import ScanIcon from '../../../../assets/_DashBoard/ScanIcon';
import FilterIcon from '../../../../assets/_DashBoard/FilterIcon';
import WL_WHMRow from '../../../../ui/WL_WHMRow';
const TodayTaskData = [
    {
        id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
        itemName: 'BlueBerry 1',
        number: "#1",
        thirdPartyPalletID: '000-1-3',
        binLoc: 'binLoc 1',
        itemCode: 'itemCode 1',
        allocated: 'allocated  1',
        origion: 'origion 1',
        availble: 'availble 1',
        unit: 'unit 1',
        recontroll: 'recontroll 1',

        packaging: 'packaging 1',
        boxType: 'boxType 1',
        controller: 'controller 1',
        supplier: 'supplier 1',
        brand: 'recontbrandoll 1',
        palletID: 'palletID 1',
        palletType: 'palletType 1',
        quantity: 'quantity 1',
        GGN: 'GGN 1',
        Grower: 'recGrowerontroll 1',
    },
    {
        id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
        itemName: 'BlueBerry 2',
        number: "#1",
        thirdPartyPalletID: '000-1-3',
        binLoc: 'binLoc 2',
        itemCode: 'itemCode 2',
        allocated: 'allocated  2',
        origion: 'origion 2',
        availble: 'availble 2',
        unit: 'unit 2',
        recontroll: 'recontroll 2',

        packaging: 'packaging 2',
        boxType: 'boxType 2',
        controller: 'controller 2',
        supplier: 'supplier 2',
        brand: 'recontbrandoll 2',
        palletID: 'palletID 2',
        palletType: 'palletType 2',
        quantity: 'quantity 2',
        GGN: 'GGN 2',
        Grower: 'recGrowerontroll 2',
    },
    {
        id: '58694a0f-3da1-471f-bd96-145571e29d72',
        itemName: 'BlueBerry 3',
        number: "#1",
        thirdPartyPalletID: '000-1-3',
        binLoc: 'binLoc 3',
        itemCode: 'itemCode 3',
        allocated: 'allocated  3',
        origion: 'origion 3',
        availble: 'availble 3',
        unit: 'unit 3',
        recontroll: 'recontroll 3',

        packaging: 'packaging 3',
        boxType: 'boxType 3',
        controller: 'controller 3',
        supplier: 'supplier 3',
        brand: 'recontbrandoll 3',
        palletID: 'palletID 3',
        palletType: 'palletType 3',
        quantity: 'quantity 3',
        GGN: 'GGN 3',
        Grower: 'recGrowerontroll 3',
    },
];



const renderItemOrders = ({ item }) => {
    return (
        <View style={styles.WHMListDiv}>
            <View style={styles.FD_R}>
                <View style={{ flex: 5, paddingTop: rfSpacing.m, }}>
                    <Text style={{
                        fontSize: rfSpacing.xxl,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>Item: {item.itemName}</Text>
                </View>
                <View style={styles.F1_FD_R}>
                    <Text style={{
                        fontSize: rfSpacing['4xl'],
                        color: colors.WL_Primary,
                        padding: rfSpacing.m,
                        backgroundColor: '#DFE7FF',
                        fontWeight: 'bold'
                    }}>{item.number}</Text>
                </View>
            </View>
            <View style={{ marginTop: rfSpacing.l }}></View>

            <WL_WHMRow
                keyL={'ItemCode :'}
                keyR={'Allocted :'}
                valueL={item.itemCode}
                valueR={item.allocated}
            />
            <WL_WHMRow
                keyL={'Origion :'}
                keyR={'Availble :'}
                valueL={item.origion}
                valueR={item.availble}
            />
            <WL_WHMRow
                keyL={'Unit :'}
                keyR={'Recontrol :'}
                valueL={item.unit}
                valueR={item.recontroll}
            />
            <WL_WHMRow
                keyL={'Origion :'}
                keyR={'boxType :'}
                valueL={item.origion}
                valueR={item.boxType}
            />
            <WL_WHMRow
                keyL={'controller :'}
                keyR={'supplier :'}
                valueL={item.controller}
                valueR={item.supplier}
            />
            <WL_WHMRow
                keyL={'Brand :'}
                keyR={'Pallet ID :'}
                valueL={item.brand}
                valueR={item.palletID}
            />
            <WL_WHMRow
                keyL={'PalletType :'}
                keyR={'Quantity :'}
                valueL={item.palletType}
                valueR={item.quantity}
            />
            <WL_WHMRow
                keyL={'GGN :'}
                keyR={'Grower :'}
                valueL={item.GGN}
                valueR={item.Grower}
            />
            <WL_WHMRow
                keyL={'3rd party pallet ID :'}
                keyR={'Bin Loc :'}
                valueL={item.thirdPartyPalletID}
                valueR={item.binLoc}
            />
            <View style={{ marginVertical: rfSpacing.xxl }}></View>
        </View>
    );
};

export const WH_Management = ({ navigation }: any) => {
    return (
        <ScroolAuth>
            <WL_Header
                heading={'WareHouse'}
                MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                NotificationPress={() => Alert.alert('NotificationPress')}
                ThemePress={() => Alert.alert('ThemePress')}
            />
            <WL_WHHeader
                heading={'WH Items'}
                backPress={() => navigation.goBack()}
            />
            <View style={{
                flexDirection: 'row',
                marginHorizontal: rfSpacing['4xl'],
                marginTop: rfSpacing.xxl,
            }}>
                <Pressable
                    onPress={() => Alert.alert('scan library')}
                    style={{ flex: 1 }}>
                    <ScanIcon />
                </Pressable>
                <Pressable
                    onPress={() => Alert.alert('Open Filter')}
                    style={{ flex: 1, alignItems: 'flex-end' }}>
                    <FilterIcon />
                </Pressable>
            </View>
            <FlatList
                data={TodayTaskData}
                keyExtractor={item => item.id}
                renderItem={renderItemOrders}
            />





        </ScroolAuth>
    );
};


