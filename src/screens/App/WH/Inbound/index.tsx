import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    Image,
    View,
    Alert,
    Text,
    Pressable,
    TouchableOpacity,
} from 'react-native';
import ScroolAuth from '../../../../ui/ScrollAuth';
import { DrawerActions } from '@react-navigation/native';
import styles from '../../../Auth/styles';
import WL_Header from '../../../../ui/WL_Header';
import rfSpacing from '../../../../theme/rfSpacing';
import colors from '../../../../theme/colors';
import Accordion from 'react-native-collapsible/Accordion';
import FilterIcon from '../../../../assets/_DashBoard/FilterIcon';
import WL_WHHeader from '../../../../ui/WL_WHHeader';
import WL_WHMRow from '../../../../ui/WL_WHMRow';
import WL_WHMRowSingle from '../../../../ui/WL_WHMRowSingle';
import WL_ModalFilterWH from '../../../../ui/WL_ModalFilterWH';
import WL_SearchHeader from '../../../../ui/WL_SearchHeader';

export const WH_Inbound = ({ navigation }: any) => {
    const [activeSection, setactiveSection] = useState([]);
    const [isModalVisible, setModalVisible] = useState(false);
    const [DateDisplay, setDateDisplay] = useState(new Date());
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };

    const [item, setsetItem] = useState('');

    const updateSections = activeSections => {
        setactiveSection(activeSections);
    };

    const TodayTaskData = [
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            itemName: 'BlueBerry 1',
            status: 'Completed',
            number: "#1",

            type: 'Inbound',
            orderNo: 'orderNo 1',
            vehicalNo: 'vehicalNo 1',
            destination: 'destination 1',
            pallets: 'pallets 1',
            transportCompany: 'transportCompany 1',
            modeOfTransport: 'modeOfTransport 1',
            bussinesPartner: 'bussinesPartner 1',
            Employee: 'Employee 1',
        },
        {
            id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            itemName: 'BlueBerry 2',
            status: 'Completed',
            number: "#1",

            type: 'Inbound',
            orderNo: 'orderNo 2',
            vehicalNo: 'vehicalNo 2',
            destination: 'destination 2',

            pallets: 'pallets 2',
            transportCompany: 'transportCompany 2',
            modeOfTransport: 'modeOfTransport 2',
            bussinesPartner: 'bussinesPartner 2',
            Employee: 'Employee 2',
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d72',
            itemName: 'BlueBerry 3',
            status: 'Completed',
            number: "#1",

            type: 'Inbound',
            orderNo: 'orderNo 3',
            vehicalNo: 'vehicalNo 3',
            destination: 'destination 3',

            pallets: 'pallets 3',
            transportCompany: 'transportCompany 3',
            modeOfTransport: 'modeOfTransport 3',
            bussinesPartner: 'bussinesPartner 3',
            Employee: 'Employee 3',
        },
    ];
    const TodayTaskSearchData = [
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            itemName: 'BlueBerry 1',
            status: 'Completed',
            number: "#1",

            type: 'Inbound',
            orderNo: 'orderNo 1',
            vehicalNo: 'vehicalNo 1',
            destination: 'destination 1',
            pallets: 'pallets 1',
            transportCompany: 'transportCompany 1',
            modeOfTransport: 'modeOfTransport 1',
            bussinesPartner: 'bussinesPartner 1',
            Employee: 'Employee 1',
        },

    ];

    const renderHeader = (section, _, isActive) => {
        return (
            <View
                style={[isActive ? styles.WHMListDivH : styles.WHMListDivInAcH]}>
                <View style={styles.FD_R}>
                    <View style={styles.F1_FD_R}>
                        <Text style={styles.WHMnHeaderNumberTxt}>{section?.number}</Text>
                    </View>
                    <View style={styles.F3_PT_M}>
                        <Text style={styles.FS_XXL_C_H_FW_B}>Item: {section?.itemName}</Text>
                    </View>
                    <View style={styles.F2_FD_R}>
                        <View>
                            <Text style={styles.FS_M_C_H_FW_B}>Status: </Text>
                        </View>
                        <View>
                            <Text style={styles.statusGreenTxt}>{section?.status}</Text>
                        </View>

                    </View>
                </View>
                <View style={styles.MT_L}></View>

                <WL_WHMRow
                    keyL={'Type :'}
                    keyR={'Order No :'}
                    valueL={section.type}
                    valueR={section.orderNo}
                />
                <WL_WHMRowSingle
                    keyL={'Vehicle No :'}
                    //   keyR={'Destination :'}
                    valueL={section.vehicalNo}
                // valueR={section.destination}
                />
                <WL_WHMRowSingle
                    keyL={'Destination:'}
                    //   keyR={'Destination :'}
                    valueL={section.destination}
                // valueR={section.destination}
                />
            </View>
        );
    };
    const renderHeaderPallet = (section, _, isActive) => {
        return (
            <View
                style={[isActive ? styles.WHMListDivH : styles.WHMListDivInAcH]}>
                <View style={styles.FD_R}>
                    <View style={styles.F3_PT_M}>
                        <Text style={styles.FS_XXL_C_H_FW_B}>Item: {section?.itemName}</Text>
                    </View>

                </View>
                <View style={styles.MT_L}></View>

                <WL_WHMRow
                    keyL={'Box Quantity:'}
                    keyR={'Box Type:'}
                    valueL={section.type}
                    valueR={section.orderNo}
                />
                {/* <WL_WHMRowSingle
                    keyL={'Order No:'}
                    //   keyR={'Destination :'}
                    valueL={section.vehicalNo}
                // valueR={section.destination}
                /> */}
                <WL_WHMRowSingle
                    keyL={'Pallet Quantity:'}
                    //   keyR={'Destination :'}
                    valueL={section.destination}
                // valueR={section.destination}
                />
            </View>
        );
    };
    const renderContentPallet = (section, _, isActive) => {
        return (
            <View
                style={[isActive ? styles.WHMListDiv : styles.WHMListDivInAc]}>
                <WL_WHMRowSingle
                    keyL={'Pallet type :'}
                    valueL={section.pallets}
                />
                <WL_WHMRowSingle
                    keyL={'Brand :'}
                    valueL={section.transportCompany}
                />
                <WL_WHMRowSingle
                    keyL={'Pack type :'}
                    valueL={section.modeOfTransport}
                />

                <WL_WHMRowSingle
                    keyL={'3rd Party PAL ID:'}
                    valueL={section.bussinesPartner}
                />
                <WL_WHMRowSingle
                    keyL={'Unit :'}
                    valueL={section.Employee}
                />

                <WL_WHMRowSingle
                    keyL={'GGN :'}
                    valueL={section.Employee}
                />

                <WL_WHMRowSingle
                    keyL={'Origin :'}
                    valueL={section.Employee}
                />

                <WL_WHMRowSingle
                    keyL={'Variety :'}
                    valueL={section.Employee}
                />

                <WL_WHMRowSingle
                    keyL={'Grower :'}
                    valueL={section.Employee}
                />


            </View>
        );
    };
    const renderContent = (section, _, isActive) => {
        return (
            <View
                style={[isActive ? styles.WHMListDiv : styles.WHMListDivInAc]}>
                <WL_WHMRowSingle
                    keyL={'Pallets :'}
                    valueL={section.pallets}
                />
                <WL_WHMRowSingle
                    keyL={'Transport Company :'}
                    valueL={section.transportCompany}
                />
                <WL_WHMRowSingle
                    keyL={'3rd Party Dn No.:'}
                    valueL={section.transportCompany}
                />
                <WL_WHMRowSingle
                    keyL={'Mode of Transportation :'}
                    valueL={section.modeOfTransport}
                />

                <WL_WHMRowSingle
                    keyL={'Bussines Partner :'}
                    valueL={section.bussinesPartner}
                />
                <WL_WHMRowSingle
                    keyL={'Employee :'}
                    valueL={section.Employee}
                />
            </View>
        );
    };
    return (
        <ScroolAuth>
            <WL_Header
                heading={'Inbound'}
                MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                NotificationPress={() => Alert.alert('NotificationPress')}
                ThemePress={() => Alert.alert('ThemePress')}
            />
            <WL_WHHeader heading={'Purchase Orders'} backPress={() => navigation.goBack()} />
            <View style={styles.FD_R_MH_4_MT_4}>
                <View
                    style={styles.f1}>
                    <Text style={styles.FS_XL_C_P}>09 Records</Text>
                </View>
                <Pressable
                    onPress={() => toggleModal()}
                    //   onPress={() => Alert.alert('Open Filter')}
                    style={styles.f1_AI_FE}>
                    <FilterIcon />
                </Pressable>
            </View>

            <Accordion
                activeSections={activeSection}
                sections={TodayTaskData}
                renderHeader={renderHeader}
                renderContent={renderContent}
                onChange={updateSections}
                duration={400}
                touchableComponent={TouchableOpacity}
            />
            <View style={styles.MT_L}></View>
            <WL_SearchHeader heading={'Pallet Information'} />

            <View style={[styles.AI_C_JC_C_MT_L, styles.MV_L]}>
                <Text style={styles.FS_XXL_C_H_FW_B}>Item: BlueBerry</Text>
            </View>

            <Accordion
                activeSections={activeSection}
                sections={TodayTaskSearchData}
                renderHeader={renderHeaderPallet}
                renderContent={renderContentPallet}
                onChange={updateSections}
                duration={400}
                touchableComponent={TouchableOpacity}
            />


            <WL_ModalFilterWH
                toggleModal={toggleModal} isModalVisible={isModalVisible}
                DateDisplay={DateDisplay} setDateDisplay={setDateDisplay}

                firstIn={item} setfirstIn={setsetItem}
                titlefirstIn={'Item'} placeholderfirstIn={'Enter Item Code'}

                secondIn={item} setsecondIn={setsetItem}
                titlesecondIn={'Business Partner'} placeholdersecondIn={'Partner name'}

                thirdIn={item} setthirdIn={setsetItem}
                titlethirdIn={'Location'} placeholderthirdIn={'WareHouse Location'}

                fourthIn={item} setfourthIn={setsetItem}
                titlefourthIn={'Vehicle'} placeholderfourthIn={'Vehicle Type'}

                fifthIn={item} setfifthIn={setsetItem}
                titlefifthIn={'Vessel NO.'} placeholderfifthIn={'Vessel Number'}

                sixIn={item} setsixIn={setsetItem}
                titlesixIn={'Container NO.'} placeholdersixIn={'Container Number'}

                sevenIn={item} setsevenIn={setsetItem}
                titlesevenIn={'Controller'} placeholdersevenIn={'Enter Controller'}

                eightIn={item} seteightIn={setsetItem}
                titleeightIn={'Plate NO.'} placeholdereightIn={'Plate Number'}
            />
        </ScroolAuth>
    );
};


