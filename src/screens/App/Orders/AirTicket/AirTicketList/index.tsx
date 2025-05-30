import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    Image,
    View,
    Alert,
    ScrollView,
    Dimensions,
    Pressable
} from 'react-native';
import Screen from '../../../../../ui/Screen';
import Pay_Header from '../../../../../ui/WL_Header';
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import Pay_SearchBar from '../../../../../ui/Pay_SearchBar';
import SearchIcon from '../../../../../assets/_BottomTab/SearchIcon';

import { PayRollMenuImages } from '../../../../../ui/Images';
import Pay_ExpandableList from '../../../../../ui/Pay_ExpandableList';

import styles from '../../../../Auth/styles';
import Pay_ModalFilter from '../../../../../ui/Pay_ModalFilter';
import Pay_ModalCancelReq from '../../../../../ui/Pay_ModalCancelRequ';
export const AirTicketMain = ({ navigation }: any) => {
    const [activeTab, setActiveTab] = React.useState("Requests");
    const [SearchIn, setSearchIn] = React.useState();
    const [activeSection, setactiveSection] = useState([]);

    const [isModalVisible, setModalVisible] = useState(false);
    const [DateDisplay, setDateDisplay] = useState(new Date());

    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };

    const [isModalVisibleCancel, setisModalVisibleCancel] = useState(false);
    const toggleModalCancel = () => {
        setisModalVisibleCancel(!isModalVisibleCancel);
    };

    const [toggleCheckBoxA, setToggleCheckBoxA] = useState(false)
    const [toggleCheckBoxAP, setToggleCheckBoxAP] = useState(false)
    const [toggleCheckBoxP, setToggleCheckBoxP] = useState(false)
    const [toggleCheckBoxC, setToggleCheckBoxC] = useState(false)
    const [toggleCheckBoxD, setToggleCheckBoxD] = useState(false)

    const item = [
        {
            id: 1,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Pending',
        },
        {
            id: 2,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Iraq',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Approved',
        },
        {
            id: 3,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Saudia',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Pending',
        },
        {
            id: 4,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Qatar',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Cancelled',
        },
        {
            id: 4,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Qatar',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Declined',
        },
        {
            id: 5,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Cancelled',
        },
        {
            id: 6,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Approved',
        },
        {
            id: 7,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Pending',
        },
        {
            id: 8,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Pending',
        },
        {
            id: 9,
            RequestFor: 'Abdul Salam Muhamad',
            Departure: 'Dubai',
            Destination: 'Syria',
            DepartureDate: '12/11/2024 09:00 PM',
            ArrivalDate: '12/12/2024 01:00 PM',
            AirTicketCode: '09',
            AirTicketBalance: '1',
            NoofTickets: '1',
            Attachments: 'Attachmnet name here',
            Status: 'Pending',
        },
    ];

    const CustomHeader = ({ navigation, activeTab, setActiveTab }) => (
        <View style={styles.header}>
            <TouchableOpacity onPress={() => setActiveTab("Requests")}>
                <Text style={[styles.tabText, activeTab === "Requests" && styles.activeTab]}>
                    Requests
                </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab("History")}>
                <Text style={[styles.tabText, activeTab === "History" && styles.activeTab]}>
                    History
                </Text>
            </TouchableOpacity>
        </View>
    );


    const updateSections = activeSections => {
        setactiveSection(activeSections);
        // this.setState({activeSections});
    };
    useEffect(() => {
        navigation.getParent()?.setOptions({
            tabBarStyle: {
                display: 'none',
            },
        });
        return () =>
            navigation.getParent()?.setOptions({
                tabBarStyle: undefined,
            });
    }, [navigation]);
    return (
        <Screen>
            <Pay_Header
                heading={'Air Tickets'}
                subHeading={'Add and manage air ticket requests and see history of airtickets'}
                btnsVisible={true}
                showPlusBtn={true}
                backPress={() => navigation.goBack()}
                plusPress={() => navigation.navigate('AirTicketForm')}
            />
            <View style={styles.FD_R}>
                <View style={styles.f5_MR_L}>
                    <Pay_SearchBar Title={'Search'} SearchIn={SearchIn} setSearchIn={setSearchIn} />
                </View>
                <Pressable onPress={() => toggleModal()}>
                    <Image source={PayRollMenuImages.filterIcon} style={styles.SearchFilter} />
                </Pressable>
            </View>
            <View style={styles.f1}>
                <CustomHeader navigation={navigation} activeTab={activeTab} setActiveTab={setActiveTab} />
                {/* <Text>{SearchIn}</Text> */}
                <ScrollView style={styles.MH_m4xl}>
                    {activeTab === "Requests" ?
                        <Pay_ExpandableList
                            item={item}
                            activeSection={activeSection}
                            setactiveSection={setactiveSection}
                            updateSections={updateSections}
                            cancelPress={toggleModalCancel}
                        />
                        : <Pay_ExpandableList
                            item={item}
                            activeSection={activeSection}
                            setactiveSection={setactiveSection}
                            updateSections={updateSections}
                            cancelPress={toggleModalCancel}
                        />}
                </ScrollView>

            </View>

            <Pay_ModalFilter
                toggleModal={toggleModal} isModalVisible={isModalVisible}
                DateDisplay={DateDisplay}
                toggleCheckBoxA={toggleCheckBoxA} setToggleCheckBoxA={setToggleCheckBoxA}
                toggleCheckBoxAP={toggleCheckBoxAP} setToggleCheckBoxAP={setToggleCheckBoxAP}
                toggleCheckBoxP={toggleCheckBoxP} setToggleCheckBoxP={setToggleCheckBoxP}
                toggleCheckBoxC={toggleCheckBoxC} setToggleCheckBoxC={setToggleCheckBoxC}
                toggleCheckBoxD={toggleCheckBoxD} setToggleCheckBoxD={setToggleCheckBoxD}

                setDateDisplay={setDateDisplay} />

            <Pay_ModalCancelReq
                toggleModal={toggleModalCancel} isModalVisible={isModalVisibleCancel} />
        </Screen>
    );
};
