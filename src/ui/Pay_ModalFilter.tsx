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
const windowheight = Dimensions.get('window').height;
const Pay_ModalFilter = ({ toggleModal, isModalVisible,
    toggleCheckBoxA ,setToggleCheckBoxA,
    toggleCheckBoxAP, setToggleCheckBoxAP,
    toggleCheckBoxP, setToggleCheckBoxP,
    toggleCheckBoxC, setToggleCheckBoxC,
    toggleCheckBoxD, setToggleCheckBoxD,
    setDateDisplay }: any) => {
    return (
        <Modal
            style={styles.JC_FE_M_0}
            isVisible={isModalVisible}>
            <View style={styles.divModalFilter}>
                <View style={styles.MT_L}>
                    <Pay_Heading Title={"Filters"} />
                </View>
                <View style={styles.MV_L}>
                    <Pay_MediumTitle Title={'Status'} />
                </View>
                <View style={styles.FD_R_AI_C}>
                    <View style={styles.F1_AI_FE_JC_C}>
                        <Pay_CheckBox
                            toggleCheckBox={toggleCheckBoxA}
                            setToggleCheckBox={setToggleCheckBoxA} />
                    </View>
                    <View style={styles.f5_AI_S}>
                        <Pay_Description Title={'All'} />
                    </View>
                </View>

                <View style={styles.FD_R_AI_C}>
                    <View style={styles.F1_AI_FE_JC_C}>
                        <Pay_CheckBox
                            toggleCheckBox={toggleCheckBoxAP}
                            setToggleCheckBox={setToggleCheckBoxAP} />
                    </View>
                    <View style={styles.f5_AI_S}>
                        <Pay_Description Title={'Approved'} />
                    </View>
                </View>

                <View style={styles.FD_R_AI_C}>
                    <View style={styles.F1_AI_FE_JC_C}>
                        <Pay_CheckBox
                            toggleCheckBox={toggleCheckBoxP}
                            setToggleCheckBox={setToggleCheckBoxP} />
                    </View>
                    <View style={styles.f5_AI_S}>
                        <Pay_Description Title={'Pending'} />
                    </View>
                </View>

                <View style={styles.FD_R_AI_C}>
                    <View style={styles.F1_AI_FE_JC_C}>
                        <Pay_CheckBox
                            toggleCheckBox={toggleCheckBoxC}
                            setToggleCheckBox={setToggleCheckBoxC} />
                    </View>
                    <View style={styles.f5_AI_S}>
                        <Pay_Description Title={'Cancelled'} />
                    </View>
                </View>

                <View style={styles.FD_R_AI_C}>
                    <View style={styles.F1_AI_FE_JC_C}>
                        <Pay_CheckBox
                            toggleCheckBox={toggleCheckBoxD}
                            setToggleCheckBox={setToggleCheckBoxD} />
                    </View>
                    <View style={styles.f5_AI_S}>
                        <Pay_Description Title={'Declined'} />
                    </View>
                </View>
                <View style={styles.MT_L}>
                    <Pay_MediumTitle Title={'Date Range'} />
                </View>
                <Pay_DatePicker
                    Title={"Start Date"}
                    setDateDisplay={setDateDisplay} />

                <Pay_DatePicker Title={"End Date"}D
                    setDateDisplay={setDateDisplay} />
                {/* <Text>{DateDisplay.toLocaleDateString()}</Text> */}
                <View style={styles.MV_L} >
                    <Pay_PrimaryButton
                        Title="Apply Filters"
                        PressFun={() => toggleModal()}
                    />
                </View>
            </View>
        </Modal>
    );
};


export default Pay_ModalFilter;
