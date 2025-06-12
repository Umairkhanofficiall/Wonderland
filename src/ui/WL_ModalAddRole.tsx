import React from 'react';
import { View, Dimensions, ScrollView, Text, Pressable } from 'react-native';

import Modal from 'react-native-modal';
import styles from '../screens/Auth/styles';
import WL_PrimaryButton from './WL_PrimaryButton';
import WL_PrimaryButtonHollow from './WL_PrimaryButtonHollow';
import ArrowDownIcon from '../assets/_DashBoard/ArrowDownIcon';
import rfSpacing from '../theme/rfSpacing';
import WL_InputSimple from './WL_InputSimple';
import WL_InputSimpleMultiline from './WL_InputSimpleMultiline';
import CrossIcon from '../assets/_DashBoard/CrossIcon';
const WL_ModalAddRole = ({ toggleModal, isModalVisible, RoleName, setRoleName,
    RoleDesc, setRoleDesc,
}: any) => {
    return (
        <Modal
            isVisible={isModalVisible}>
            <View style={styles.divModalFilterAddRole}>

                <View style={{ flexDirection: 'row', marginVertical: rfSpacing['4xl'] }}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.WHMListValueText}>Add Role</Text>
                    </View>
                    <Pressable
                    onPress={()=>toggleModal()}
                    style={{ flex: 1, alignItems: 'flex-end' }}>
                        <CrossIcon />
                    </Pressable>
                </View>

                <View>
                    <WL_InputSimple
                        state={RoleName} setState={setRoleName}
                        placeholder={"Enter role name"} title={"Role Name"}
                    />
                </View>
                <View>
                    <WL_InputSimpleMultiline
                        state={RoleDesc} setState={setRoleDesc}
                        placeholder={"Enter role Description"} title={"Description"}
                    />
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


export default WL_ModalAddRole;
