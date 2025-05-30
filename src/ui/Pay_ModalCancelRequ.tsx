import React from 'react';
import { View } from 'react-native';

import Modal from 'react-native-modal';
import Pay_Heading from './Pay_Heading';
import Pay_Description from './Pay_Description';
import Pay_WhiteButton from './Pay_WhiteButton';
import styles from '../screens/Auth/styles';
import CancelRequest from '../assets/_PayRoll/cancelRequest';
import Pay_RedButton from './Pay_RedButton';
const Pay_ModalCancelReq = ({ toggleModal, isModalVisible }: any) => {
    return (
        <Modal
            isVisible={isModalVisible}>
            <View style={styles.MCR_Top}>
                <View style={styles.MCR_ImageDiv}>
                    <CancelRequest />
                </View>
                <View style={styles.AI_C_MT_L}>
                    <Pay_Heading Title={"Cancel Request?"} />
                </View>
                <View style={styles.AI_C_MT_L}>
                    <Pay_Description Title={'Do you want to cancel this request?'} />
                </View>
                <View style={styles.FD_R}>
                    <View style={styles.f1_MV_XXL_MH_L} >
                        <Pay_RedButton Title={'Yes,Cancel'} PressFun={() => toggleModal()} />
                    </View>
                    <View style={styles.f1_MV_XXL_MH_L} >
                        <Pay_WhiteButton Title={'No'} PressFun={() => toggleModal()} />
                    </View>

                </View>

            </View>
        </Modal>
    );
};


export default Pay_ModalCancelReq;
