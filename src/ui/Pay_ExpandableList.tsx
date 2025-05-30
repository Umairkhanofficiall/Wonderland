import React from 'react';
import { Text, Pressable, Image, Dimensions, TouchableOpacity, StyleSheet, View } from 'react-native';
import colors from '../theme/colors';
import rfSpacing from '../theme/rfSpacing';
import Accordion from 'react-native-collapsible/Accordion';

import { PayRollMenuImages } from './Images';
import * as Animatable from 'react-native-animatable';
import Pay_WhiteButton from './Pay_WhiteButton';

const windowwidth = Dimensions.get('window').width;
const Pay_ExpandableList = ({ updateSections,
    activeSection, setactiveSection, item,cancelPress, }: any) => {

    const renderHeader = (section, _, isActive) => {
        return (
            <Animatable.View
                duration={200}
                style={[isActive ? styles.active : styles.inactive]}>
                <View style={styles.headerView}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.headerTitle}>ID</Text>
                        <Text style={styles.headerValue}>Value</Text>
                    </View>
                    <View style={{ flex: 5 }}>
                        <Text style={styles.headerTitle}>Name</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={{}}>
                                <Text style={styles.headerValue}>{section?.Departure}-{section?.Destination}</Text>
                            </View>

                            <View style={{ marginLeft: rfSpacing.l }}>
                                <Text
                                    style={section.Status == 'Pending' ?
                                        styles.statusTextPend :
                                        section.Status == 'Approved' ?
                                            styles.statusTextApp : styles.statusTextDec}> {section?.Status}
                                </Text>
                            </View>
                        </View>


                    </View>


                    <View style={{ flex: 0.5, justifyContent: "center" }}>
                        {isActive ? (
                            <Image source={PayRollMenuImages.arrowUp} style={styles.ArrowDownS} />
                        ) : (
                            <Image source={PayRollMenuImages.arrowDown} style={styles.ArrowDownS} />
                        )}
                    </View>
                </View>
            </Animatable.View>
        );
    };

    const renderContent = (section, _, isActive) => {
        return (
            <>
                <Animatable.View
                    duration={0}
                    style={[isActive ? styles.active : styles.inactive]}>

                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Request For :
                            </Animatable.Text>
                        </View>
                        <View style={{ flex: 2 }}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.RequestFor}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Departure:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.Departure}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Destination:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.Destination}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Departure Date:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.DepartureDate}
                            </Animatable.Text>
                        </View>
                    </View>

                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Arrival Date:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.ArrivalDate}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                AirTicket Code:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.AirTicketCode}
                            </Animatable.Text>
                        </View>
                    </View>

                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                AirTicket Balance:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.AirTicketBalance}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                No. of Tickets:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.NoofTickets}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Attachments:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableTextV}>
                                {section.Attachments}
                            </Animatable.Text>
                        </View>
                    </View>
                    <View style={styles.fRow}>
                        <View style={styles.f1}>
                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                style={styles.expandableText}>
                                Status:
                            </Animatable.Text>
                        </View>
                        <View style={styles.f2_AI_Base}>


                            <Animatable.Text
                                duration={0}
                                easing="ease-out"
                                //      style={styles.expandableTextV}
                                style={section.Status == 'Pending' ?
                                    styles.statusTextPend :
                                    section.Status == 'Approved' ?
                                        styles.statusTextApp : styles.statusTextDec}>
                                {section.Status}
                            </Animatable.Text>
                        </View>

                    </View>
                    <View style={styles.mV_xl_MH_4XL}>
                        <Pay_WhiteButton Title={'Cancel'} PressFun={() => cancelPress()} />
                    </View>
                    <View style={styles.space}></View>
                </Animatable.View>
            </>
        );
    };

    return (
        <Accordion
            activeSections={activeSection}
            sections={item}
            //   renderSectionTitle={renderSectionTitle}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={updateSections}
            duration={400}
            touchableComponent={TouchableOpacity}
        />
    );
};

const styles = StyleSheet.create({
    space: {
        flexDirection: 'row',
        marginTop: rfSpacing.m,
    },
    f1: {
        flex: 1,
    },
    f2: {
        flex: 2,
    },
    f2_AI_Base: {
        flex: 2,
        alignItems: 'baseline'
    },
    mVxl: {
        marginVertical: rfSpacing.s
    },
      mV_xl_MH_4XL: {
        marginVertical: rfSpacing.s,
        marginHorizontal:rfSpacing['4xl']
    },
    expandableText: {
        fontSize: rfSpacing.l,
        color: colors.PR_DescLightGray,
        marginBottom: rfSpacing.xs,
        paddingLeft: rfSpacing.l,
        paddingVertical: rfSpacing.xxs,
    },
    expandableTextV: {
        fontSize: rfSpacing.l,
        fontWeight: '500',
        color: colors.PR_HeadingColor,
        marginBottom: rfSpacing.xs,
    },
    expandableTextBG: {
        backgroundColor: colors.yellow,
        fontSize: rfSpacing.xl,
        fontWeight: '600',
        color: colors.PR_HeadingColor,
        marginBottom: rfSpacing.xs,
    },
    fRow: {
        flexDirection: 'row',
    },

    active: {
        backgroundColor: colors.fetWhite,
        width: windowwidth,
        //  marginBottom: rfSpacing.s,
        alignSelf: 'center',
        height: 'auto',
        elevation: 2,
    },
    inactive: {
        backgroundColor: colors.fetWhite,
        width: windowwidth,
        alignSelf: 'center',
      //  marginBottom: rfSpacing.xs,
        marginTop: rfSpacing.xs,
        height: 'auto',
        elevation: 2,
    },
    headerView: {
        flexDirection: 'row',
        padding: rfSpacing.m,
    },
    headerTitle: {
        fontSize: rfSpacing.m,
        color: colors.PR_DescLightGray,
    },
    headerValue: {
        fontSize: rfSpacing.l,
       // fontWeight:'600',
        color: colors.PR_HeadingColor,
    },
    statusTextPend: {
        fontSize: rfSpacing.l,
        color: colors.PR_HeadingColor,
        backgroundColor: '#FFF6CD',
    },
    statusTextApp: {
        fontSize: rfSpacing.l,
        color: colors.PR_HeadingColor,
        backgroundColor: '#D1FFE9',
        flexWrap: 'wrap',
    },
    statusTextDec: {
        fontSize: rfSpacing.l,
        color: colors.PR_HeadingColor,
        backgroundColor: '#FFE2E7',
    },
    f6: {
        flex: 6,
    },
    iconSize: {
        height: rfSpacing.xl,
        width: rfSpacing.xl,
    },
    ArrowDownS: {
        height: rfSpacing['4xl'],
        width: rfSpacing['4xl'],
    },

});

export default Pay_ExpandableList;





// const Pay_ExpandableList = ({
//     }: any) => {
//     return
//     (
//         <View></View>
//     );
// };