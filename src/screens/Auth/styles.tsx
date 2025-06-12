import { StyleSheet, Platform } from 'react-native';
import { Dimensions } from 'react-native';
import colors from '../../theme/colors';
import rfSpacing from '../../theme/rfSpacing';
import spacing from '../../theme/spacing';
const windowwidth = Dimensions.get('window').width;
const windowheight = Dimensions.get('window').height;

export default StyleSheet.create({

  //Common
  fhalf: { flex: 0.5, },
  f1: {
    flex: 1
  },
  f1_JC_C: { flex: 1, justifyContent: 'center' },
  f1_MV_XXL_MH_L: {
    flex: 1,
    marginVertical: rfSpacing.xxl,
    marginHorizontal: rfSpacing.l,
  },
  F1_JC_C_AI_C: { flex: 1, justifyContent: "center", alignItems: "center" },
  f1_AI_FE: { flex: 1, alignItems: 'flex-end' },
  f1_AI_C: { flex: 1, alignItems: 'center' },
  F1nHalf: {
    flex: 1.5
  },
  f1nHalf_AI_FE: { flex: 1.5, alignItems: "flex-end" },
  f2: {
    flex: 2
  },
  f3: {
    flex: 3
  },
  F3_JC_C:
    { flex: 3, justifyContent: "center" },
  F3_PT_M: { flex: 3, paddingTop: rfSpacing.m, },
  f4: {
    flex: 4
  },
  f5: {
    flex: 5,
  },
  f5_AI_S: {
    flex: 5,
    alignItems: "flex-start",
  },
  f5_MR_L:
    { flex: 5, marginRight: rfSpacing.l },

  FD_R: {
    flexDirection: "row"
  },
  FD_R_M: {
    flexDirection: "row",
    marginVertical: rfSpacing.xxs
  },
  F8_ML_M: { flex: 8, marginLeft: rfSpacing.m },
  MH_m4xl: { marginHorizontal: -rfSpacing['4xl'] },
  ML_4: { paddingLeft: rfSpacing['4xl'] },
  AI_C_MV_XXL: {
    alignItems: 'center',
    marginVertical: rfSpacing.xxl,
  },
  FS_XXL_C_W_FW_6: {
    fontSize: rfSpacing.xxl,
    color: colors.WL_White,
    fontWeight: '600'
  },
  AI_C: {
    alignItems: 'center',
  },
  AI_C_MH_6: {
    alignItems: 'center',
    marginHorizontal: rfSpacing['6xl'],
  },
  F1_JC_E: {
    flex: 1,
    justifyContent: 'flex-end',
    // marginVertical: rfSpacing['4xl'],
  },
  F1_JC_E3: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: rfSpacing['8xl'],
  },
  FD_R_MH_4_MV_L: {
    flexDirection: 'row',
    marginHorizontal: rfSpacing['4xl'],
    marginVertical: rfSpacing.l,
  },
  F1_AI_FE_JC_C: {
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center"
  },
  F1_AI_FE_JC_C_MV_4: {
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center",
    marginVertical: rfSpacing['4xl']
  },
  F1_JC_C_MV_4: {
    flex: 1,
    // alignItems: "flex-end",
    justifyContent: "center",
    marginVertical: rfSpacing['4xl']
  },
  FW_7_C_D_FS_XL: {
    fontWeight: '600',
    color: colors.PR_HeadingColor,
    fontSize: rfSpacing.xl,
  },
  FW_7_C_B_FS_L: {
    fontWeight: '600',
    color: colors.WL_Primary,
    fontSize: rfSpacing.l,
  },
  FD_R_MB_4_MH_XXL_GAP_S: {
    flexDirection: "row",
    marginBottom: rfSpacing['4xl'],
    marginHorizontal: rfSpacing.xxl,
    gap: rfSpacing.s,
  },
  C_D_FS_L: {
    color: colors.PR_inputGray,
    fontSize: rfSpacing.l,
    fontWeight: '600'
  },
  C_D_FS_L_FW_6: {
    color: colors.PR_inputGray,
    fontSize: rfSpacing.l,
    fontWeight: '600'
  },
  F1_AI_CJC_E: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  AI_C_MT_L: {
    alignItems: 'center',
    marginTop: rfSpacing.l
  },

  AI_C_MT_XS: {
    alignItems: 'center',
    marginTop: rfSpacing.xs
  },

  F1_JC_E_MB_L: {
    // flex: 1,
    justifyContent: 'flex-end',
    marginBottom: rfSpacing.l,
    //  backgroundColor: "green"
  },
  JC_E_MB_L: {
    // flex: 1,
    justifyContent: 'flex-end',
    marginBottom: rfSpacing.l,
    //  backgroundColor: "green"
  },
  F1_FD_R_G_L: {
    flex: 1,
    flexDirection: 'row',
    gap: rfSpacing.l
  },


  // WH
  WHMainText: {
    fontSize: rfSpacing.l,
    color: colors.WL_HeadingColor,
    textAlign: "center",
  },
  // WH Managemnt
  inputStyle: {
    width: 'auto',//
    backgroundColor: colors.PR_InputClor,
    borderWidth: 1,
  },
  dropdownText: {
    fontSize: rfSpacing.m,
    color: colors.WL_DescLightGray,
  },

  WHMnHeadertxt: {
    fontSize: rfSpacing.xxl,
    color: colors.WL_HeadingColor,
    fontWeight: 'bold'
  },
  WHMnListtxt: {
    fontSize: rfSpacing.xl,
    color: colors.WL_HeadingColor,
    fontWeight: 'bold'
  },
  WHMnListCtxt: {
    fontSize: rfSpacing.l,
    color: colors.WL_HeadingColor,
    fontWeight: 'bold'
  },
  slistbgRow: {
    paddingLeft: rfSpacing.xxl,
    backgroundColor: colors.WL_listBG,
    paddingVertical: rfSpacing.xxl,
  },
  txtViewList: {
    flex: 3,
    paddingLeft: rfSpacing.xxl,
    justifyContent: 'center',
    paddingVertical: rfSpacing.xxl,
  },
  WHMnHeaderNumberTxt: {
    fontSize: rfSpacing['4xl'],
    color: colors.WL_Primary,
    padding: rfSpacing.m,
    backgroundColor: '#DFE7FF',
    fontWeight: 'bold'
  },
  // WMS DashBoard
  FD_R_MH_4_MT_4_G_5: {
    flexDirection: 'row',
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing['4xl'],
    gap: 5
  },
  FD_R_MH_4_MT_4: {
    flexDirection: 'row',
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing['4xl'],

  },
  FD_R_MH_4_MT_4_G_10: {
    flexDirection: 'row',
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing['4xl'],
    gap: 10
  },

  WHMListDivH: {
    //   borderRadius: rfSpacing.s,
    paddingLeft: rfSpacing.m,
    marginHorizontal: rfSpacing['4xl'],
    //  marginBottom: rfSpacing.xl,
    paddingBottom: rfSpacing.xxl,
    marginTop: rfSpacing.xl,
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  WHMListDivInAcH: {
    borderRadius: rfSpacing.s,
    paddingLeft: rfSpacing.m,
    paddingBottom: rfSpacing.xxl,
    //   marginBottom: rfSpacing.xl,
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing.xl,
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  WHMListDiv: {
    //   borderRadius: rfSpacing.s,
    paddingLeft: rfSpacing.m,
    marginHorizontal: rfSpacing['4xl'],
    paddingBottom: rfSpacing.xxl,
    marginBottom: rfSpacing.xl,
    //  marginTop: rfSpacing.xl,
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },



  WHMListDivInAc: {
    borderRadius: rfSpacing.s,
    paddingLeft: rfSpacing.m,
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing.xl,
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  WHMListKeyText: {
    fontSize: rfSpacing.l,
    color: colors.WL_HeadingColor,
    fontWeight: '600'
  },

  FS_XXL_C_H_FW_B: {
    fontSize: rfSpacing.xxl,
    color: colors.WL_HeadingColor,
    fontWeight: 'bold'
  },
  FS_M_C_H_FW_B: {
    fontSize: rfSpacing.m,
    color: colors.WL_HeadingColor,
    fontWeight: 'bold'
  },
  FS_XL_C_P: { fontSize: rfSpacing.xl, color: colors.WL_Primary },
  statusGreenTxt: {
    fontSize: rfSpacing.m,
    color: colors.WL_HeadingColor,
    padding: rfSpacing.m,
    backgroundColor: '#B9FFBB',
    fontWeight: 'bold'
  },
  WHMListValueText: {
    fontSize: rfSpacing.l,
    color: colors.WL_DescLightGray,
    fontWeight: '600'
  },

  ///WMS_List qr scan
  centerText: {
    flex: 1,
    fontSize: rfSpacing.xl,
    // textAlign:'center',

    // padding: 32,
    color: colors.WL_HeadingColor
  },
  textBold: {
    fontWeight: '500',
    color: '#000'
  },
  buttonText: {
    fontSize: rfSpacing.xxl,
    color: colors.WL_White,
    backgroundColor: colors.WL_Red,
    padding: rfSpacing.xxl,
    //  paddingHorizontal:rfSpacing.xxl,
    width: windowwidth / 1.5,
    borderRadius: rfSpacing.xl,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  buttonTouchable: {
    paddingTop: rfSpacing['7xl'],
    // padding: 16
    //backgroundColor:'yellow',
    // backgroundColor:colors.WL_Red,
    // height:'auto',
    // flex:1,
    // paddingHorizontal:20,
    alignItems: "flex-end",
    justifyContent: 'flex-end'

  },

  //WMS_List HEader
  ListHeaderContainer: {
    flexDirection: "row",
    borderRadius: rfSpacing.s,
    padding: rfSpacing.m,
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing['4xl'],
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,

  },
  ListHeaderTxtL: {
    fontWeight: '600',
    fontSize: rfSpacing.xl,
    color: colors.WL_DescLightGray,
  },
  ListHeaderTxtR: {
    fontSize: rfSpacing.l,
    fontWeight: '600',
    borderRadius: rfSpacing.xxl,
    backgroundColor: '#DBEDFF',
    color: colors.WL_Primary,
    padding: rfSpacing.s,
  },
  //Header WL
  WLHeaderCenterDiv: {
    flex: 3,
    alignItems: "center",
    justifyContent: 'flex-end',
    marginLeft: rfSpacing.xxl
  },

  //Profile  WL
  inputTitle: {
    marginHorizontal: rfSpacing['5xl'],
    fontWeight: '600', fontSize: rfSpacing.l,
    color: colors.WL_DescLightGray
  },

  logout: {
    flexDirection: 'row',
    // backgroundColor: "green",
    // alignItems: 'center',
    // height:'auto',
    flex: 1,
    padding: rfSpacing.xxl,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  logoutText: {
    color: colors.WL_Red,
    marginLeft: rfSpacing.xl,
    fontSize: rfSpacing.xl,
  },

  MV_L: {
    marginVertical: rfSpacing.m
  },
  MV_S: {
    marginVertical: rfSpacing.s
  },
  MB_L: {
    marginBottom: rfSpacing.l
  },
  MT_L: {
    marginTop: rfSpacing.l
  },
  MT_4: {
    marginTop: rfSpacing['4xl']
  },
  MT_7: {
    marginTop: rfSpacing['7xl']
  },
  F2_JC_C_MH_4: {
    flex: 2,
    justifyContent: "center",
    marginHorizontal: rfSpacing['4xl']
  },

  AI_C_JC_C_MT_XXL: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: rfSpacing.xxl,
  },
  AI_C_JC_C_MT_L: {
    alignItems: 'center',
    justifyContent: 'center',
    // marginTop: rfSpacing.l,
  },
  F2_FD_R: {
    // flex: 2,
    flexDirection: "row",
    alignItems: "center",
    // marginVertical:5,
  },
  FD_R_AI_C: {
    flexDirection: "row",
    alignItems: "center",
  },

  F1_FD_R: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  MH_4: {
    marginHorizontal: rfSpacing['4xl']
  },
  // Pin Code screen
  codeFieldRoot: { marginTop: rfSpacing['4xl'] },
  cell: {
    borderRadius: rfSpacing.l,
    width: rfSpacing['6xl'],
    height: rfSpacing['7xl'],
    lineHeight: rfSpacing['7xl'],
    fontSize: rfSpacing['4xl'],
    borderWidth: 1,
    borderColor: '#00000030',
    textAlign: 'center',
  },
  focusCell: {
    borderColor: '#000',
    textAlign: 'center',
  },
  iconBtnTextW:
  {
    fontSize: rfSpacing.l,
    color: colors.WL_White,
    marginLeft: rfSpacing.l,
    textAlign: 'center'
  },
  iconBtnTextB: {
    marginLeft: rfSpacing.l,
    fontSize: rfSpacing.l,
    textAlign: 'center',
    color: colors.WL_Primary
  },
  iconBtnBGB: {
    backgroundColor: '#D0E8FF',
    paddingVertical: rfSpacing.l,
    flexDirection: 'row', flex: 2,
    borderRadius: rfSpacing.xl,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconBtnP: {
    backgroundColor: colors.WL_Primary,
    paddingVertical: rfSpacing.l,
    flexDirection: 'row', flex: 1,
    borderRadius: rfSpacing.xl,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconBtnSharpAC: {
    backgroundColor: colors.WL_Primary,
    paddingVertical: rfSpacing.l,
    flexDirection: 'row', flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconBtnSharpINAC: {
    backgroundColor: colors.WL_BorderColor,
    paddingVertical: rfSpacing.l,
    flexDirection: 'row', flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  tickIconSize: { height: rfSpacing.xxl, width: rfSpacing.xxl },
  //Login
  aLogin: {
    //  height: windowheight / 4,
    marginBottom: rfSpacing['4xl'],
    // width: windowwidth,//scale.widthPrimry,
  },
  bLogin: {
    //  height: rfSpacing['4HVS'],//windowheight / 1.7,
    // width: windowwidth,//scale.widthPrimry,
    // marginBottom:rfSpacing['4xl'],
  },
  cLogin: {
    // backgroundColor:"red",
    height: 'auto',
    // flex:1
    // marginTop:rfSpacing['3xl'],
    // height: windowheight / 4,
    //  width: windowwidth,//scale.widthPrimry,
  },
  twoFA: {
    // gap:3,
    //  alignItems:'center',
    height: rfSpacing['5HVS'],//windowheight / 1.7,
    //  width: windowwidth- rfSpacing.xxl,//scale.widthPrimry,
  },


  ImageStyleLogoLogin: {
    height: spacing['2H'],
    width: spacing['2H'],
  },

  ImageStyleBGLogin: {
    height: spacing['1.5H'],
    width: windowwidth,
  },
  ImageStyleBGBottomLogin: {
    height: rfSpacing['2H'],
    width: windowwidth,//scale.widthPrimry,
  },

  // Header
  HeaderDiv: {
    paddingTop: rfSpacing['7xlV'],
    paddingBottom: rfSpacing.xxl,
    backgroundColor: colors.WL_HeaderBG,
    paddingHorizontal: rfSpacing['4xl'],
  },
  HeaderBack: {
    backgroundColor: colors.MainPrimaryColor,
    flex: 1,
    borderRadius: rfSpacing.xs,
    paddingVertical: rfSpacing.xs,
    flexDirection: "row",
  },
  f1_AI_C_JC_C: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: "center"
  },
  f1_AI_C_JC_CC: {
    flex: 1,
    alignItems: 'center',
    justifyContent: "center"
  },
  f2_AI_C_JC_C: {
    flex: 2,
    justifyContent: 'center',
    alignItems: "center"
  },
  ListItemBG: {
    borderRadius: rfSpacing.s,
    paddingVertical: rfSpacing.m,
    marginHorizontal: rfSpacing['4xl'],
    marginTop: rfSpacing.xl,
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  ListItemBGPer: {
    borderRadius: rfSpacing.s,
    paddingVertical: rfSpacing.m,
    marginHorizontal: rfSpacing['4xl'],
    //  marginBottom: rfSpacing.xl,
    backgroundColor: colors.WL_White,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  newRequestTxt: { color: colors.PR_White, fontSize: rfSpacing.l },
  plusImageSize: { height: rfSpacing['4xl'], width: rfSpacing['4xl'], },


  //Pay ModalFilter
  JC_FE_M_0: {

    justifyContent: 'flex-end',
    margin: 0
  },
  divModalFilter: {
    marginTop: rfSpacing['4xl'],
    height: windowheight / 1.1,
    backgroundColor: 'white',
    paddingHorizontal: rfSpacing.xxl,
    borderTopRightRadius: rfSpacing['4xl'],
    borderTopLeftRadius: rfSpacing['4xl'],
  },
  divModalFilterAddRole: {
    backgroundColor: 'white',
    paddingHorizontal: rfSpacing.xxl,
    paddingBottom: rfSpacing.xxl,
  },

  //Pay_MenuItem
  ParentMenuItem: {
    paddingTop: rfSpacing['4xl'],
    paddingLeft: rfSpacing['3xl'],
    justifyContent: "center",
    width: 'auto',
    height: 'auto',
  },
  // Two FA
  aTwoFA: {
    height: windowheight / 6,
    width: windowwidth,//

  },
  bTwoFA: {
    height: windowheight / 1.5,
    width: windowwidth,

  },
  container2fa: {
    width: 'auto',
    // margin:10
  },
  Wraper2fa: {
    marginHorizontal: rfSpacing['3xl'],

  },
  pinCodeContainer: {
    backgroundColor: colors.PR_InputClor,
    borderRadius: rfSpacing.s,
  },
  ImageStyleLogo: {
    height: spacing['1H'],
    width: spacing['1H'],
  },


  /// AirTicket List 
  SearchFilter: {
    height: rfSpacing['6xl'],
    width: rfSpacing['6xl'],
  },

  header: {
    flexDirection: "row",
    paddingTop: rfSpacing.l,
  },
  tabText: {
    fontSize: rfSpacing.xl,
    fontWeight: "600",
    marginRight: rfSpacing.l,
    //    marginHorizontal: rfSpacing.l,
    color: colors.PR_inputGray,
  },
  activeTab: {
    color: colors.MainPrimaryColor,
    borderBottomWidth: rfSpacing.xxs,
    borderBottomColor: colors.MainPrimaryColor,
    paddingBottom: rfSpacing.m,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },


  //Modal Cancel Request
  MCR_Top: {
    backgroundColor: colors.PR_White,
    borderRadius: rfSpacing.xxl,
    gap: 5,
    paddingVertical: rfSpacing['4xl'],
  },
  MCR_ImageDiv: {
    marginTop: rfSpacing['4xl'],
    marginVertical: rfSpacing['4xl'],
    height: rfSpacing['1H'],
    alignItems: 'center',
    justifyContent: "center"
  }
});
