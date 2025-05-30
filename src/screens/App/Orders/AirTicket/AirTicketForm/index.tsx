import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    Image,
    View,
    Alert,
    ScrollView,
    Dimensions
} from 'react-native';
import Screen from '../../../../../ui/Screen';
import Pay_Header from '../../../../../ui/WL_Header';

import Pay_CardShadowBG from '../../../../../ui/Pay_CardShadowBG';
import Pay_InputWithTitle from '../../../../../ui/Pay_InputWithTitle';
import Pay_PrimaryButton from '../../../../../ui/Pay_PrimaryButton';
import Pay_WhiteButton from '../../../../../ui/Pay_WhiteButton';
import Pay_DatePicker from '../../../../../ui/Pay_DatePicker';
import Pay_PrimarySmallBtn from '../../../../../ui/Pay_PrimarySmallBtn';
import styles from '../../../../Auth/styles';
import Pay_ModalSuccessPost from '../../../../../ui/Pay_ModalSuccessPost';
import Pay_AttachmentPicker from '../../../../../ui/Pay_AttachmentPicker';

import Pay_DropDownPicker from '../../../../../ui/Pay_DropDownPicker';

export const AirTicketForm = ({ navigation }: any) => {
    const [activeTab, setActiveTab] = React.useState("Requests");
    const [DateDisplay, setDateDisplay] = useState(new Date());

    const [isModalVisibleSuccess, setisModalVisibleSuccess] = useState(false);
    const toggleModalSuccess = () => {
        setisModalVisibleSuccess(!isModalVisibleSuccess);
    };

    const [openRM, setOpenRM] = useState(false);
    const [SelectedItem, setSelectedItem] = useState(0);
    const [valueRM, setValueRM] = useState(null);
    const [itemsRM, setItemsRM] = useState([
        { label: 'Salman Ejaz', value: 'Salman Ejaz' },
        { label: 'Jhon Doe', value: 'Jhon Doe' },
        { label: 'M. Seikh', value: 'M. Seikh' },
        { label: 'A. Rehman', value: 'A. Rehman' },
        { label: 'M. Zahid', value: 'M. Zahid' },
        { label: 'Zainab', value: 'Zainab' },

    ]);

    return (
        <Screen>
            <Pay_Header
                heading={'AirTicket Request'}
                subHeading={''}
                btnsVisible={true}
                showPlusBtn={false}
                backPress={() => navigation.goBack()}
                plusPress={() => Alert.alert('Plus Fun')}
            />
            <ScrollView
                showsVerticalScrollIndicator={false}>
                <Pay_CardShadowBG>
                    <Pay_DropDownPicker
                        Title={"Request For"} placeholder={'Select Person'}
                        openRM={openRM} valueRM={valueRM}
                        itemsRM={itemsRM} setOpenRM={setOpenRM} setValueRM={setValueRM}
                        setItemsRM={setItemsRM} setSelectedItem={setSelectedItem}

                    />
                    <Pay_InputWithTitle Title={"Departure"} placeHold={'Enter Departure Location'} />
                    <Pay_InputWithTitle Title={"Destination"} placeHold={'Enter Destination Location'} />
                    <Pay_DatePicker
                        Title={"Departure Date"}
                        setDateDisplay={setDateDisplay} />
                    <Pay_DatePicker
                        Title={"Arrival Date"}
                        setDateDisplay={setDateDisplay} />
                    <Pay_InputWithTitle Title={"AirTicket Code"} placeHold={'Enter AirTicket Code'} />
                    <Pay_InputWithTitle Title={"AirTicket Balance"} placeHold={'Enter AirTicket Balance'} />
                    <Pay_InputWithTitle Title={"No. of Tickets"} placeHold={'Enter No. of Tickets'} />

                    <Pay_AttachmentPicker
                        Title={"Attachment"}
                        setDateDisplay={setDateDisplay} />

                    <View style={styles.FD_R_MB_4_MH_XXL_GAP_S}>
                        <View style={styles.f1}>
                            <Pay_WhiteButton Title={'Cancel'} PressFun={() => Alert.alert('Cancel Pressed')} />
                        </View>
                        <View style={styles.f1}>
                            <Pay_PrimarySmallBtn Title={'Submit'} PressFun={() => toggleModalSuccess()} />
                        </View>
                    </View>

                </Pay_CardShadowBG>
            </ScrollView>

            <Pay_ModalSuccessPost
                toggleModal={toggleModalSuccess} isModalVisible={isModalVisibleSuccess} />
        </Screen>
    );
};

