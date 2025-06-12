import React, { useState } from 'react';
import { View, Dimensions, Pressable, FlatList, ScrollView, Text } from 'react-native';

import Modal from 'react-native-modal';
import styles from '../screens/Auth/styles';
import WL_PrimaryButton from './WL_PrimaryButton';
import WL_PrimaryButtonHollow from './WL_PrimaryButtonHollow';
import rfSpacing from '../theme/rfSpacing';
import CrossIcon from '../assets/_DashBoard/CrossIcon';
import colors from '../theme/colors';
import DropDownPicker from 'react-native-dropdown-picker';
const WL_ModalAR = ({ toggleModal, isModalVisible, RoleName, setRoleName,
    RoleDesc, setRoleDesc,
}: any) => {

    // const [openRM, setOpenRM] = useState(false);
    const [SelectedItem, setSelectedItem] = useState(0);

    const [openStates, setOpenStates] = useState({});
    const [valueStates, setValueStates] = useState({});

    const [openStatesA, setOpenStatesA] = useState({});
    const [valueStatesA, setValueStatesA] = useState({});

    // const [valueRM, setValueRM] = useState(null);
    const [itemsRM, setItemsRM] = useState([
        { label: 'Role Name 1', value: 'Role Name 1' },
        { label: 'Role Name 2', value: 'Role Name 2' },
        { label: 'Role Name 3', value: 'Role Name 3' },
        { label: 'Role Name 4', value: 'Role Name 4' },
        { label: 'Role Name 5', value: 'Role Name 5' },
        { label: 'Role Name 6', value: 'Role Name 6' },

    ]);
    const [itemsA, setItemsA] = useState([
        { label: 'Create', value: 'Create' },
        { label: 'Edit', value: 'Edit' },
        { label: 'View', value: 'View' },
        { label: 'Delete', value: 'Delete' },

    ]);

    const PermissionData = [
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            name: 'Name 1',
            employeeID: 'EMP 1',
            assignedRole: '',
            action: '',
        },
        {
            id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            name: 'Name 2',
            employeeID: 'EMP 2',
            assignedRole: '',
            action: '',
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d72',
            name: 'Name 3',
            employeeID: 'EMP 3',
            assignedRole: '',
            action: '',
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d322',
            name: 'Name 4',
            employeeID: 'EMP 4',
            assignedRole: '',
            action: '',
        },
    ];

    const renderPermissionHeader = ({ item }) => {
        return (
            <View style={{
                flexDirection: 'row',
                backgroundColor: '#C8D5FF',
                paddingVertical: rfSpacing.xxl,
            }}>

                <View style={{ flex: 1, }}>
                    <Text style={{
                        fontSize: rfSpacing.m,
                        color: colors.WL_Primary,
                        fontWeight: 'bold',
                        textAlign: 'center'
                    }}>Name</Text>
                </View>
                <View style={{ flex: 1, }}>
                    <Text style={{
                        fontSize: rfSpacing.m,
                        color: colors.WL_Primary,
                        fontWeight: 'bold',
                        textAlign: 'center'
                    }}>Employee ID</Text>
                </View>
                <View style={{ flex: 2, }}>
                    <Text style={{
                        fontSize: rfSpacing.m,
                        color: colors.WL_Primary,
                        fontWeight: 'bold',
                        textAlign: 'center'
                    }}>Assigned Role</Text>
                </View>
                <View style={{ flex: 2 }}>
                    <Text style={{
                        fontSize: rfSpacing.m,
                        color: colors.WL_Primary,
                        fontWeight: 'bold',
                        textAlign: 'center'
                    }}>Action</Text>
                </View>
            </View>
        );
    };
    const renderPermissionItem = ({ item }) => {
        const isOpen = openStates[item.id] || false;
        const selectedValue = valueStates[item.id] || null;

        const isOpenA = openStatesA[item.id] || false;
        const selectedValueA = valueStatesA[item.id] || null;

        const handleSetOpen = (open) => {
            setOpenStates(prev => ({
                ...prev,
                [item.id]: open,
            }));
        };
        const handleSetOpenA = (open) => {
            setOpenStatesA(prev => ({
                ...prev,
                [item.id]: open,
            }));
        };


        return (
            <View style={{
                flexDirection: 'row',
                borderWidth: 1,
                borderColor: colors.WL_BorderColor,
                paddingVertical: rfSpacing.xxl,
            }}>

                <View style={{ flex: 1,justifyContent:'center' }}>
                    <Text style={{
                        fontSize: rfSpacing.m,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold',
                        textAlign:'center'
                    }}>{item.name}</Text>
                </View>
                <View style={{ flex: 1,justifyContent:'center' }}>
                    <Text style={{
                        fontSize: rfSpacing.m,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>{item.employeeID}</Text>
                </View>

                <View style={styles.f2_AI_C_JC_C}>
                    <DropDownPicker
                        style={styles.inputStyle}
                        textStyle={styles.dropdownText}

                        disableBorderRadius={true}
                        open={isOpen}
                        value={selectedValue}
                        listMode="MODAL"
                        placeholder={"Select Role "}
                        placeholderStyle={{
                            color: colors.WL_DescLightGray,
                            fontSize: rfSpacing.l,
                        }}
                        items={itemsRM}
                        setOpen={handleSetOpen}
                        //   setValue={handleSetValue}
                        //     onSelectItem={handleSetValue}
                        setItems={setItemsRM}
                        onSelectItem={selectedItem => {
                            console.log(selectedItem, '---->');
                            setValueStates(prev => ({
                                ...prev,
                                [item.id]: selectedItem.value,
                            }));
                            //   console.log(selectedItem, '---->');
                            ///   setSelectedItem(selectedItem?.value);
                            // Optional: additional logic
                        }}
                    />
                </View>
                <View style={styles.f2_AI_C_JC_C}>
                    <DropDownPicker
                        style={styles.inputStyle}
                        textStyle={styles.dropdownText}

                        disableBorderRadius={true}
                        open={isOpenA}
                        value={selectedValueA}
                        listMode="MODAL"
                        placeholder={"Select Action "}
                        placeholderStyle={{
                            color: colors.WL_DescLightGray,
                            fontSize: rfSpacing.l,
                        }}
                        items={itemsA}
                        setOpen={handleSetOpenA}
                        //   setValue={handleSetValue}
                        //     onSelectItem={handleSetValue}
                        setItems={setItemsA}
                        onSelectItem={selectedItem => {
                            console.log(selectedItem, '---->');
                            setValueStatesA(prev => ({
                                ...prev,
                                [item.id]: selectedItem.value,
                            }));
                            //   console.log(selectedItem, '---->');
                            ///   setSelectedItem(selectedItem?.value);
                            // Optional: additional logic
                        }}
                    />
                </View>
            </View>
        );
    };

    return (
        <Modal
            isVisible={isModalVisible}>
            <View style={styles.divModalFilterAddRole}>

                <View style={[styles.FD_R,styles.MV_L,styles.MT_4]}>
                    <View style={styles.f1}>
                        <Text style={styles.WHMListValueText}>Assign Role</Text>
                    </View>
                    <Pressable
                        onPress={() => toggleModal()}
                        style={styles.f1_AI_FE}>
                        <CrossIcon />
                    </Pressable>
                </View>

                <FlatList
                    data={PermissionData}
                    keyExtractor={item => item.id}
                    ListHeaderComponent={renderPermissionHeader}
                    renderItem={renderPermissionItem}

                />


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
