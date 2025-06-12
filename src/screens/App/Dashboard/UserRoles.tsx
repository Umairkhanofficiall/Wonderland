import React, { useState, useContext, useEffect, useRef } from 'react';
import { Alert, View, Text, FlatList, Pressable } from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { DrawerActions } from '@react-navigation/native';
import WL_Header from '../../../ui/WL_Header';
import colors from '../../../theme/colors';
import rfSpacing from '../../../theme/rfSpacing';
import styles from '../../Auth/styles';
import WL_RoleSelectorDashBoard from '../../../ui/WL_RoleSelectorDashboard';
import WL_DashBoardHeader from '../../../ui/WL_DashBoardHeader';
import PlusIcon from '../../../assets/_DashBoard/PlusIcon';
import UserCodeIcon from '../../../assets/_Profile/UserCodeIcon';
import ArrowDownIcon from '../../../assets/_DashBoard/ArrowDownIcon';
import EditIcon from '../../../assets/_DashBoard/EditIcon';
import WL_ModalAddRole from '../../../ui/WL_ModalAddRole';
import WL_ModalAR from '../../../ui/WL_ModalAR';
// export const UserRoles = ({ navigation }: any) => {
const UserRoles = ({ RolesData, }: any) => {
    const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
    const [selectedRole, setSelectedRole] = useState('User');
    //console.log(Data, "--->>");

    const [isModalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };

    const [RoleName, setRoleName] = useState('');
    const [RoleDesc, setRoleDesc] = useState('');


    const [isModalVisible2, setModalVisible2] = useState(false);
    const toggleModal2 = () => {
        setModalVisible2(!isModalVisible2);
    };

    const renderItemRecentChecks = ({ item }) => {
        return (
            <View style={styles.ListItemBG}>
                <View style={styles.FD_R}>
                    <View style={styles.f1_AI_C_JC_CC}>
                        <UserCodeIcon />
                    </View>
                    <View style={{ flex: 5, paddingVertical: rfSpacing.m, }}>
                        <View>
                            <Text style={{
                                fontSize: rfSpacing.l,
                                color: colors.WL_HeadingColor,
                                fontWeight: 'bold'
                            }}>{item.type} </Text>
                        </View>
                        <View style={styles.f1}>
                            <Text style={{
                                fontSize: rfSpacing.l,
                                color: colors.WL_DescLightGray,
                            }}>{item.description} </Text>

                        </View>

                    </View>
                    <View style={styles.f1_AI_C_JC_CC}>
                        <EditIcon />
                    </View>
                    <View style={styles.f1_AI_C_JC_CC}>
                        <ArrowDownIcon />
                    </View>
                </View>


            </View>
        );
    };

    return (
        <>
            {/* this is Role section */}
            <WL_DashBoardHeader title={'User Roles'} />
            <View style={styles.FD_R_MH_4_MT_4_G_10}>
                <Pressable
                    onPress={() => toggleModal2()}
                    style={styles.iconBtnBGB}>
                    <UserCodeIcon />
                    <Text style={styles.iconBtnTextB}>Assign Roles to users</Text>
                </Pressable>
                <Pressable
                    onPress={() => toggleModal()}
                    style={styles.iconBtnP}>
                    <PlusIcon />
                    <Text style={styles.iconBtnTextW}>Add Role</Text>
                </Pressable>
            </View>
            
            <FlatList
                data={RolesData}
                keyExtractor={item => item.id}
                renderItem={renderItemRecentChecks}
            />


            <WL_ModalAddRole toggleModal={toggleModal} isModalVisible={isModalVisible}
                RoleName={RoleName} setRoleName={setRoleName}
                RoleDesc={RoleDesc} setRoleDesc={setRoleDesc}
            />

            <WL_ModalAR
                toggleModal={toggleModal2} isModalVisible={isModalVisible2}
                RoleName={RoleName} setRoleName={setRoleName}
                RoleDesc={RoleDesc} setRoleDesc={setRoleDesc}
            />
        </>
    );
};

export default UserRoles;