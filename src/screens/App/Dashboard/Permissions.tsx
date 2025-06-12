import React, { useState, useContext, useEffect, useRef } from 'react';
import { Alert, View, Text, FlatList, Pressable } from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import colors from '../../../theme/colors';
import rfSpacing from '../../../theme/rfSpacing';
import styles from '../../Auth/styles';
import PlusIcon from '../../../assets/_DashBoard/PlusIcon';
import { Image } from 'react-native-animatable';
import CheckBox from '@react-native-community/checkbox';
import WL_DashBoardHeaderEditable from '../../../ui/WL_DashBoardHeaderEditable';
import DropDownPicker from 'react-native-dropdown-picker';

// export const UserRoles = ({ navigation }: any) => {
const Permissions = ({ PermissionData, }: any) => {
    const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
    const [selectedRole, setSelectedRole] = useState('User');
    const [EditStatus, setEditStatus] = useState(false);
    const [toggleCheckBox, setToggleCheckBox] = useState(false)
    //console.log(Data, "--->>");


    const [openRM, setOpenRM] = useState(false);
    const [SelectedItem, setSelectedItem] = useState(0);
    const [valueRM, setValueRM] = useState(null);
    const [itemsRM, setItemsRM] = useState([
        { label: 'Role Name 1', value: 'Role Name 1' },
        { label: 'Role Name 2', value: 'Role Name 2' },
        { label: 'Role Name 3', value: 'Role Name 3' },
        { label: 'Role Name 4', value: 'Role Name 4' },
        { label: 'Role Name 5', value: 'Role Name 5' },
        { label: 'Role Name 6', value: 'Role Name 6' },

    ]);

    const permissionsListHeader = ({ item }) => {
        return (
            <View style={{
                flexDirection: 'row',
                backgroundColor: '#C8D5FF',
                marginHorizontal: rfSpacing['4xl'],
                marginTop: rfSpacing['4xl'],
                paddingVertical: rfSpacing.xxl,
            }}>

                <View style={{ flex: 3, paddingLeft: rfSpacing.xxl }}>
                    <Text style={{
                        fontSize: rfSpacing.l,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>Section </Text>
                </View>
                <View style={{ flex: 1, }}>
                    <Text style={{
                        fontSize: rfSpacing.l,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>Create </Text>
                </View>
                <View style={{ flex: 1, }}>
                    <Text style={{
                        fontSize: rfSpacing.l,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>View </Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontSize: rfSpacing.l,
                        color: colors.WL_HeadingColor,
                        fontWeight: 'bold'
                    }}>Edit </Text>
                </View>



            </View>

        );
    };

    return (
        <>
            {/* this is Role section */}
            <WL_DashBoardHeaderEditable title={'Permissions'}
                EditStatus={EditStatus}
                setEditStatus={setEditStatus} />
            <View style={styles.FD_R_MH_4_MT_4_G_10}>
                <Pressable style={styles.iconBtnSharpAC}>
                    <PlusIcon />
                    <Text style={styles.iconBtnTextW}>Roles</Text>
                </Pressable>
                <Pressable style={styles.iconBtnSharpINAC}>
                    <PlusIcon />
                    <Text style={styles.iconBtnTextW}>Users</Text>
                </Pressable>
                <Pressable style={styles.iconBtnSharpINAC}>
                    <PlusIcon />
                    <Text style={styles.iconBtnTextW}>Groups</Text>
                </Pressable>
            </View>
            <View style={{
                flexDirection: 'row',
                marginHorizontal: rfSpacing['4xl'],
                marginVertical: rfSpacing['4xl']
            }}>
                <View style={{ flex: 1, justifyContent: "center" }}>
                    <Text style={styles.WHMnListtxt}>Select role:</Text>
                </View>
                <View style={{ flex: 2, justifyContent: "center" }}>
                    <DropDownPicker
                        style={styles.inputStyle}
                        disableBorderRadius={true}
                     //   listMode="MODAL"
                        open={openRM}
                        value={valueRM}
                        placeholder={"Select Role "}
                        items={itemsRM?.map(option => ({
                            label: option.label,
                            value: option.value,
                        }))}
                        setOpen={setOpenRM}
                        setValue={setValueRM}
                        setItems={setItemsRM}
                        onSelectItem={item => {
                            //    funCallgetRelationshipMethood();
                            //  Alert.alert('call relationship name');
                            setSelectedItem(item?.value);
                        }}

                    // onChangeValue={value => {
                    // }}
                    />
                </View>
            </View>
            <FlatList
                data={PermissionData}
                keyExtractor={item => item.Heading}
                ListHeaderComponent={permissionsListHeader}
                renderItem={({ item, index, separators }) => (
                    <View style={styles.MH_4}>
                        <View style={styles.slistbgRow}>
                            <Text style={styles.WHMnListtxt}>{item.Heading}</Text>
                        </View>
                        <FlatList
                            data={item.modules}
                            keyExtractor={item => item.id}
                            renderItem={({ item, index, separators }) => (
                                <View style={styles.FD_R}>
                                    {EditStatus ?
                                        <>
                                            <View style={styles.txtViewList}>
                                                <Text style={styles.WHMnListCtxt}>{item?.section}</Text>
                                            </View>
                                            <View style={styles.f1_JC_C}>
                                                <CheckBox
                                                    disabled={false}
                                                    value={item.create}
                                                    onValueChange={(newValue) => setToggleCheckBox(newValue)}
                                                />
                                            </View>
                                            <View style={styles.f1_JC_C}>
                                                <CheckBox
                                                    disabled={false}
                                                    value={item.view}
                                                    onValueChange={(newValue) => setToggleCheckBox(newValue)}
                                                />
                                            </View>
                                            <View style={styles.f1_JC_C}>
                                                <CheckBox
                                                    disabled={false}
                                                    value={item.edit}
                                                    onValueChange={(newValue) => setToggleCheckBox(newValue)}
                                                />
                                            </View>
                                        </> : <>
                                            <View style={styles.txtViewList}>
                                                <Text style={styles.WHMnListCtxt}>{item?.section}</Text>
                                            </View>
                                            <View style={styles.f1_JC_C}>
                                                {item.create == true ? <Image
                                                    style={styles.tickIconSize}
                                                    source={require('../../../assets/_DashBoard/check.png')} /> :
                                                    <Image
                                                        style={styles.tickIconSize}
                                                        source={require('../../../assets/_DashBoard/cross.png')} />
                                                }

                                            </View>
                                            <View style={styles.f1_JC_C}>
                                                {item.view == true ? <Image
                                                    style={styles.tickIconSize}
                                                    source={require('../../../assets/_DashBoard/check.png')} /> :
                                                    <Image
                                                        style={styles.tickIconSize}
                                                        source={require('../../../assets/_DashBoard/cross.png')} />
                                                }
                                            </View>
                                            <View style={styles.f1_JC_C}>
                                                {item.edit == true ? <Image
                                                    style={styles.tickIconSize}
                                                    source={require('../../../assets/_DashBoard/check.png')} /> :
                                                    <Image
                                                        style={styles.tickIconSize}
                                                        source={require('../../../assets/_DashBoard/cross.png')} />
                                                }
                                            </View>
                                        </>}
                                </View>
                            )}
                        />

                    </View>
                )}
            />

        </>
    );
};

export default Permissions;