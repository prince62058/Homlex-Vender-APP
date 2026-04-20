import { StyleSheet, Platform, StatusBar } from 'react-native';
import { FONTS } from '../../../constants';

// Shared styles for AddEditProduct & AddEditService forms
export const formStyles = StyleSheet.create({
    root: { flex: 1 },
    header: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        paddingHorizontal: 16, 
        paddingTop: Platform.OS === 'ios' ? 45 : (StatusBar.currentHeight || 24) + 8,
        paddingBottom: 12,
        borderBottomWidth: 1 
    },
    iconBtn: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    headerTitle: { flex: 1, textAlign: 'center', fontSize: 16, fontFamily: FONTS.black, paddingHorizontal: 10 },
    headerSaveBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10 },
    headerSaveText: { color: '#fff', fontSize: 13, fontFamily: FONTS.bold },
    scroll: { padding: 16 },
    fixedHeightInput: { height: 52 },
    textArea: { height: 80, textAlignVertical: 'top' },
    gridRow: { flexDirection: 'row', alignItems: 'flex-start', width: '100%', marginBottom: 16 },
    gridColLeft: { flex: 1, paddingRight: 6 },
    gridColRight: { flex: 1, paddingLeft: 6 },
    inputSpacing: { marginBottom: 16 },
    noMargin: { marginBottom: 0, marginTop: 0 },
    labeltext: { fontSize: 12, fontFamily: FONTS.semiBold, textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: 4, marginBottom: 8 },
    assetPicker: { aspectRatio: 1, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', overflow: 'hidden', backgroundColor: 'rgba(150,150,150,0.05)' },
    pickerInner: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
    pickerBtnText: { fontSize: 12, fontFamily: FONTS.bold },
    fullImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    saveBtn: { justifyContent: 'center', alignItems: 'center', marginTop: 16, elevation: 2 },
    saveBtnText: { color: '#fff', fontSize: 16, fontFamily: FONTS.black, letterSpacing: 0.5 },
    headerSpacer: { width: 40 },
});
