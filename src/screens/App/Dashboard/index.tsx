import React, { useState, useContext, useEffect, useRef } from 'react';
import { Alert, View, Text, FlatList, Pressable } from 'react-native';

import EcomContext from '../../../contextApi/DataProvider';
import { removeUser, getDataContext } from '../../../storage';
import { DrawerActions } from '@react-navigation/native';
import WL_Header from '../../../ui/WL_Header';
import Screen from '../../../ui/Screen';
import ThemeIcon from '../../../assets/_Header/ThemeIcon';
import colors from '../../../theme/colors';
import rfSpacing from '../../../theme/rfSpacing';
import BoxIcon from '../../../assets/_Header/BoxIcon';
import WL_DashBoardFig1 from '../../../ui/WL_DashBoardFig1';
import styles from '../../Auth/styles';
import Pay_Heading from '../../../ui/Pay_Heading';
import WL_ListHeader from '../../../ui/WL_ListHeader';
import ShipmentIcon from '../../../assets/_Header/ShipmentIcon';
import LowStockIcon from '../../../assets/_Header/LowStockIcon';
import ScroolAuth from '../../../ui/ScrollAuth';
import WL_PrimaryButton from '../../../ui/WL_PrimaryButton';
import WL_PrimaryButtonHollow from '../../../ui/WL_PrimaryButtonHollow';
import WL_DashBoardFig2 from '../../../ui/WL_DashBoardFig2';
import ArrowRightIcon from '../../../assets/_DashBoard/ArrowRightIcon';
import CompleteIcon from '../../../assets/_DashBoard/CompleteIcon';
import PendingIcon from '../../../assets/_DashBoard/PendingIcon';
import WL_RoleSelector from '../../../ui/WL_RoleSelector';
import WL_RoleSelectorDashBoard from '../../../ui/WL_RoleSelectorDashboard';
import WL_PrimaryButtonIcon from '../../../ui/WL_PrimaryButtonIcon';
import WL_DashBoardHeader from '../../../ui/WL_DashBoardHeader';
import PlusIcon from '../../../assets/_DashBoard/PlusIcon';
import UserCodeIcon from '../../../assets/_Profile/UserCodeIcon';
import ArrowIcon from '../../../assets/_PayRoll/ArrowIcon';
import ArrowDownIcon from '../../../assets/_DashBoard/ArrowDownIcon';
import EditIcon from '../../../assets/_DashBoard/EditIcon';
import UserRoles from './UserRoles';
import Permissions from './Permissions';
export const DashBoardMain = ({ navigation }: any) => {
  const { UserAuthentic, setUserAuthentic, Data }: any = useContext(EcomContext);
  const [selectedRole, setSelectedRole] = useState('User');
  //console.log(Data, "--->>");

  const TodayTaskData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      itemName: 'First Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      itemName: 'Sencond Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      itemName: 'Third Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
  ];

  const RecentChecksData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      itemName: 'First Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',

    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      itemName: 'Sencond Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      itemName: 'Third Item',
      Batch: 'First Category',
      storageNumber: '5',
      time: '10:30 AM',
    },
  ];

  const RolesData = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      type: 'Administrator',
      description: 'Full system access with all permissions',
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      type: 'QC Manager',
      description: 'Manages quality control processes and approvals',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      type: 'QC Inspector',
      description: 'Performs quality checks and submits reports',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d322',
      type: 'Viewer',
      description: 'View-only access to reports and dashboards',
    },
  ];
  const PermissionData = [

    {
      "Heading": "Warehouse Management",
      "modules": [
        {
          id: 'bd7acbea-c1b1-46css2-aed5-3ad53abb28ba',
          section: 'Warehouse & inventory',
          create: false,
          view: true,
          edit: false,
        },
        {
          id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
          section: 'Inbound',
          create: true,
          view: true,
          edit: false,
        },
        {
          id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
          section: 'Logistics',
          create: true,
          view: true,
          edit: false,
        },
        {
          id: '58694a0f-3da1-471f-bd96-145571e29d72',
          section: 'Pick & Pack',
          create: true,
          view: true,
          edit: false,
        },
        {
          id: '58694a0f-3da1-471f-bd96-145571e29d322',
          section: 'Production',
          create: false,
          view: true,
          edit: false,
        },
      ]
    },
    {
      "Heading": "User Settings",
      "modules": [
        {
          id: 'bd7acbea-c1b1-46css2-aed5-3ad53abb28ba',
          section: 'User Profile',
          create: false,
          view: true,
          edit: false,
        },
        {
          id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
          section: 'Role',
          create: true,
          view: true,
          edit: false,
        },
        {
          id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
          section: 'Permission',
          create: true,
          view: true,
          edit: false,
        },

      ]
    },



  ];



  return (
    <ScroolAuth>
      <WL_Header
        heading={'Roles & Permissions'}
        MenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        NotificationPress={() => Alert.alert('NotificationPress')}
        ThemePress={() => Alert.alert('ThemePress')}
      />
      <WL_RoleSelectorDashBoard selectedRole={selectedRole} setSelectedRole={setSelectedRole} />

      {selectedRole == 'User' ? <UserRoles RolesData={RolesData} /> : <Permissions PermissionData={PermissionData} />}













































      {/* this is Dahboard Section */}

      {/* <View
        style={styles.F1_JC_E_MB_L}>
        <WL_PrimaryButtonIcon
          Title="Add Role"
          //  PressFun={handleSubmit} TwoFA
          PressFun={() => navigation.navigate('AccountSecurity')}
        // PressFun={() => props.navigation.navigate('SignUp')}
        //  PressFun={() => setUserAuthentic(true)}
        />
      </View> */}

      {/* <View style={styles.FD_R_MH_4_MT_4_G_10}>
        <WL_DashBoardFig2
          CircleIcon={CompleteIcon}
          title={"Completed"} digit={200}
          bgColor={'#DFE7FF'} />
        <WL_DashBoardFig2
          CircleIcon={PendingIcon}
          title={"Pending"}
          digit={4}
          bgColor={'#E4F8E9'}
        />
      </View> */}

      {/* <WL_ListHeader title={'Todays Tasks'} pressFun={() => Alert.alert('get list')} /> */}

      {/* <FlatList
        data={TodayTaskData}
        keyExtractor={item => item.id}
        renderItem={renderItemTodayTask}
      />  */}

      {/* <WL_ListHeader title={'Recent Checks'} pressFun={() => Alert.alert('get list')} /> */}

      {/* <FlatList
        data={RecentChecksData}
        keyExtractor={item => item.id}
        renderItem={renderItemRecentChecks}
      /> */}
      {/* <View style={styles.MV_L}>
        <WL_PrimaryButtonHollow
          Title={'Load More Checks'}
          PressFun={() => Alert.alert('Fetch More')}
        />
      </View> */}



    </ScroolAuth>
  );
};
