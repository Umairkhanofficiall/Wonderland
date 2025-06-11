import React from 'react';
import { View, Dimensions, ScrollView, Text } from 'react-native';

import Modal from 'react-native-modal';
import styles from '../screens/Auth/styles';
import WL_PrimaryButton from './WL_PrimaryButton';
import WL_PrimaryButtonHollow from './WL_PrimaryButtonHollow';
import rfSpacing from '../theme/rfSpacing';
import CrossIcon from '../assets/_DashBoard/CrossIcon';
import colors from '../theme/colors';
const WL_ModalAR = ({ toggleModal, isModalVisible, RoleName, setRoleName,
    RoleDesc, setRoleDesc,
}: any) => {
    return (
        <Modal
            isVisible={isModalVisible}>
            <View style={styles.divModalFilterAddRole}>

                <View style={{ flexDirection: 'row', marginVertical: rfSpacing['4xl'] }}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.WHMListValueText}>Assign Role</Text>
                    </View>
                    <View style={{ flex: 1, alignItems: 'flex-end' }}>
                        <CrossIcon />
                    </View>
                </View>


                <View style={{
                    flexDirection: 'row',
                    backgroundColor: '#C8D5FF',
                //    marginHorizontal: rfSpacing['4xl'],
                //    marginTop: rfSpacing['4xl'],
                    paddingVertical: rfSpacing.xxl,
                }}>

                    <View style={{ flex: 1, paddingLeft: rfSpacing.xxl }}>
                        <Text style={{
                            fontSize: rfSpacing.m,
                            color: colors.WL_HeadingColor,
                            fontWeight: 'bold'
                        }}>Name</Text>
                    </View>
                    <View style={{ flex: 1, }}>
                        <Text style={{
                            fontSize: rfSpacing.m,
                            color: colors.WL_HeadingColor,
                            fontWeight: 'bold'
                        }}>Employee ID</Text>
                    </View>
                    <View style={{ flex: 1, }}>
                        <Text style={{
                            fontSize: rfSpacing.m,
                            color: colors.WL_HeadingColor,
                            fontWeight: 'bold'
                        }}>Assigned Role</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={{
                            fontSize: rfSpacing.m,
                            color: colors.WL_HeadingColor,
                            fontWeight: 'bold'
                        }}>Action</Text>
                    </View>



                </View>
         

                <View style={styles.MV_L} >
                    <View style={styles.FD_R}>
                        <View style={styles.f1}>
                            <WL_PrimaryButtonHollow
                                Title="Cancel"
                                PressFun={() => toggleModal()}
                            />
                        </View>
                        <View style={styles.f1}>
                            <WL_PrimaryButton
                                Title="Save Role"
                                PressFun={() => toggleModal()}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};


export default WL_ModalAR;
