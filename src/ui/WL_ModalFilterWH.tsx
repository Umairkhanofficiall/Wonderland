import React from 'react';
import { View, Dimensions } from 'react-native';

import Modal from 'react-native-modal';
import Pay_Heading from './Pay_Heading';
import Pay_MediumTitle from './Pay_MediumTitle';
import Pay_CheckBox from './Pay_CheckBox';
import Pay_Description from './Pay_Description';
import Pay_DatePicker from './Pay_DatePicker';
import Pay_PrimaryButton from './Pay_PrimaryButton';
import styles from '../screens/Auth/styles';
import WL_PrimaryButton from './WL_PrimaryButton';
import WL_PrimaryButtonHollow from './WL_PrimaryButtonHollow';
import ScroolAuth from './ScrollAuth';
import WL_DatePicker from './WL_DatePicker';
import WL_IconInput from './WL_IconInput';
import WL_InputSimple from './WL_InputSimple';
import { ScrollView } from 'react-native-gesture-handler';
const windowheight = Dimensions.get('window').height;
const WL_ModalFilterWH = ({ toggleModal, isModalVisible, setDateDisplay,
    firstIn, setfirstIn, titlefirstIn, placeholderfirstIn,
    secondIn, setsecondIn, titlesecondIn, placeholdersecondIn,
    thirdIn, setthirdIn, titlethirdIn, placeholderthirdIn,
    fourthIn, setfourthIn, titlefourthIn, placeholderfourthIn,
    fifthIn, setfifthIn, titlefifthIn, placeholderfifthIn,
    sixIn, setsixIn, titlesixIn, placeholdersixIn,
    sevenIn, setsevenIn, titlesevenIn, placeholdersevenIn,
    eightIn, seteightIn, titleeightIn, placeholdereightIn,
}: any) => {
    return (

        <Modal
            style={styles.JC_FE_M_0}
            isVisible={isModalVisible}>
            <ScrollView style={styles.divModalFilter}>
                <WL_DatePicker
                    Title={"From Date"}
                    setDateDisplay={setDateDisplay} />

                <WL_DatePicker
                    Title={"To Date"}
                    setDateDisplay={setDateDisplay} />

                <WL_InputSimple
                    state={firstIn} setState={setfirstIn}
                    placeholder={placeholderfirstIn} title={titlefirstIn}
                />
                <WL_InputSimple
                    state={secondIn} setState={setsecondIn}
                    placeholder={placeholdersecondIn} title={titlesecondIn}
                />
                <WL_InputSimple
                    state={thirdIn} setState={setthirdIn}
                    placeholder={placeholderthirdIn} title={titlethirdIn}
                />
                <WL_InputSimple
                    state={fourthIn} setState={setfourthIn}
                    placeholder={placeholderfourthIn} title={titlefourthIn}
                />
                <WL_InputSimple
                    state={fifthIn} setState={setfifthIn}
                    placeholder={placeholderfifthIn} title={titlefifthIn}
                />
                <WL_InputSimple
                    state={sixIn} setState={setsixIn}
                    placeholder={placeholdersixIn} title={titlesixIn}
                />
                <WL_InputSimple
                    state={sevenIn} setState={setsevenIn}
                    placeholder={placeholdersevenIn} title={titlesevenIn}
                />

                <WL_InputSimple
                    state={eightIn} setState={seteightIn}
                    placeholder={placeholdereightIn} title={titleeightIn}
                />





                <View style={styles.MV_L} >
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ flex: 1 }}>
                            <WL_PrimaryButtonHollow
                                Title="Cancel"
                                PressFun={() => toggleModal()}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <WL_PrimaryButton
                                Title="Search"
                                PressFun={() => toggleModal()}
                            />
                        </View>
                    </View>
                </View>
            </ScrollView>
        </Modal>
    );
};


export default WL_ModalFilterWH;
