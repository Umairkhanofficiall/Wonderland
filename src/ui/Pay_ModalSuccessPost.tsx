import React from 'react';
import { View } from 'react-native';

import Modal from 'react-native-modal';
import Pay_Heading from './Pay_Heading';
import Pay_Description from './Pay_Description';
import Pay_WhiteButton from './Pay_WhiteButton';
import styles from '../screens/Auth/styles';
import SuccessModal from '../assets/_PayRoll/SuccessModal';
const Pay_ModalSuccessPost = ({ toggleModal, isModalVisible }: any) => {
    return (
        <Modal
            isVisible={isModalVisible}>
            <View style={styles.MCR_Top}>
                <View style={styles.MCR_ImageDiv}>
                    <SuccessModal />
                </View>
                <View style={styles.AI_C_MT_L}>
                    <Pay_Heading Title={"Success?"} />
                </View>
                <View style={styles.AI_C_MT_L}>
                    <Pay_Description Title={'Your Request has been submitted successfully'} />
                </View>
                  <View style={styles.MH_4} >
                        <Pay_WhiteButton Title={'Close'} PressFun={() => toggleModal()} />
                    </View>
           

            </View>
        </Modal>
    );
};


export default Pay_ModalSuccessPost;
