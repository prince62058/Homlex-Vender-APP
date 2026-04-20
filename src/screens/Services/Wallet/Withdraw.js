import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme, ScrollView } from 'react-native';
import { COLORS, Theme, FONTS } from '../../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import InputText from '../../../component/InputText';
import CustomModal from '../../../component/CustomModal';
import Cartbtn from '../../../component/Cartbtn';
import AppHeader from '../../../component/AppHeader';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { fetchBanksThunk } from '../../../redux/homelyx/slices/bank/bankSlice';
import { fetchWalletThunk, requestWithdrawalThunk, resetWalletStatus } from '../../../redux/homelyx/slices/wallet/walletSlice';
const Withdraw = ({ navigation }) => {
    const dispatch = useDispatch();
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const { banks, upis } = useSelector(s => s.homelyx_bank || { banks: [], upis: [] });
    const { walletData } = useSelector(state => state.homelyx_wallet || {});

    // Balance from wallet API response
    const availableBalance = walletData?.availableForWithdrawal || 0;

    // Form & Modal States
    const [amount, setAmount] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [selectedMethodId, setSelectedMethodId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useFocusEffect(
        React.useCallback(() => {
            dispatch(fetchBanksThunk('BANK'));
            dispatch(fetchBanksThunk('UPI'));
            dispatch(fetchWalletThunk());
        }, [dispatch])
    );

    // Combine for selection
    const allMethods = [
        ...banks.map(b => ({
            id: b._id,
            type: 'bank',
            title: b.bankName || 'Bank Account',
            detail: `•••• ${b.accountLast4 || String(b.accountNumber || '').slice(-4)}`,
            icon: 'bank'
        })),
        ...upis.map(u => ({
            id: u._id,
            type: 'upi',
            title: u.upiHolderName || 'UPI Account',
            detail: u.upiId,
            icon: 'qrcode-scan'
        }))
    ];



    const handleWithdraw = async () => {
        const withdrawAmt = Number(amount);
        if (!amount || withdrawAmt <= 0) {
            setErrorMsg("Please enter a valid amount.");
            setShowErrorModal(true); return;
        }
        if (withdrawAmt > availableBalance) {
            setErrorMsg(`Insufficient balance. Your available balance is ₹${availableBalance.toLocaleString()}.`);
            setShowErrorModal(true); return;
        }
        if (!selectedMethodId) {
            setErrorMsg("Please select a payout method.");
            setShowErrorModal(true); return;
        }

        setIsSubmitting(true);
        try {
            const payload = {
                amount: amount,
                BankId: selectedMethodId
            };
            console.log('[WITHDRAW] ===== SUBMITTING =====');
            console.log('[WITHDRAW] Selected Method ID:', selectedMethodId);
            console.log('[WITHDRAW] Full Payload:', JSON.stringify(payload));
            const resultAction = await dispatch(requestWithdrawalThunk(payload));

            if (requestWithdrawalThunk.fulfilled.match(resultAction)) {
                setShowSuccessModal(true);
                dispatch(fetchWalletThunk()); // Refresh balance
            } else {
                setErrorMsg(resultAction.payload || "Withdrawal request failed. Please try again.");
                setShowErrorModal(true);
            }
        } catch (error) {
            setErrorMsg("An unexpected error occurred. Please try again.");
            setShowErrorModal(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Withdrawal Hub" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

                {/* 1. Amount Hub */}
                <View style={styles.amountHub}>
                    <InputText
                        label="Enter Amount"
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                        inputStyle={styles.largeInput}
                        inputBoxStyle={styles.largeInputBox}
                        labelStyle={styles.centerLabel}
                    />
                    <Text style={[styles.helperText, { color: themeMode.textMuted }]}>
                        Available for Withdrawal: ₹{availableBalance.toLocaleString()}
                    </Text>
                </View>

                {/* 2. Account Manager Section */}
                <View style={styles.methodSection}>
                    <Text style={[styles.sectionTitle, { color: themeMode.textPrimary }]}>Saved Payout Methods</Text>

                    {allMethods.length > 0 ? (
                        allMethods.map((method) => (
                            <MethodCard
                                key={method.id}
                                method={method}
                                selected={selectedMethodId === method.id}
                                onSelect={() => setSelectedMethodId(method.id)}
                                themeMode={themeMode}
                            />
                        ))
                    ) : (
                        <View style={styles.emptyMethods}>
                            <Ionicons name="card-outline" size={32} color={themeMode.textMuted} />
                            <Text style={[styles.emptyText, { color: themeMode.textMuted }]}>No payout methods saved</Text>
                        </View>
                    )}

                    <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("MyBanks")}>
                        <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.addBtnText}>Manage Payout Methods</Text>
                    </TouchableOpacity>
                </View>

                {/* 3. Action Hub */}
                <Cartbtn
                    text={isSubmitting ? "Processing..." : "Transfer to Bank"}
                    btnstyle={[styles.mainActionBtn, { backgroundColor: (allMethods.length > 0 && !isSubmitting) ? COLORS.primary : themeMode.textMuted }]}
                    textstyle={{ color: '#FFFFFF', fontFamily: FONTS.black, fontSize: 16 }}
                    onPress={handleWithdraw}
                    disabled={allMethods.length === 0 || isSubmitting}
                />

                <Text style={[styles.disclaimer, { color: themeMode.textMuted }]}>
                    Transfer may take up to 24-48 hours. Zero elevation layout active.
                </Text>
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* --- Modals --- */}

            {/* Success Modal */}
            <CustomModal
                isVisible={showSuccessModal}
                onBackdropPress={() => setShowSuccessModal(false)}
                containerStyle={{ elevation: 0, shadowOpacity: 0 }}
            >
                <View style={[styles.modalContent, { elevation: 0 }]}>
                    <View style={styles.successIconBox}>
                        <Ionicons name="checkmark-done-circle" size={60} color="#10b981" />
                    </View>
                    <Text style={[styles.modalTitle, { color: themeMode.textPrimary }]}>Request Sent!</Text>
                    <Text style={[styles.modalSub, { color: themeMode.textMuted }]}>Your transfer request for ₹{amount} has been successfully submitted.</Text>
                    <Cartbtn
                        text="Great"
                        btnstyle={styles.modalBtn}
                        textstyle={styles.modalBtnText}
                        onPress={() => { setShowSuccessModal(false); navigation.goBack(); }}
                    />
                </View>
            </CustomModal>

            {/* Error Modal (Insufficient Balance / Min Amount) */}
            <CustomModal
                isVisible={showErrorModal}
                onBackdropPress={() => setShowErrorModal(false)}
                containerStyle={{ elevation: 0, shadowOpacity: 0 }}
            >
                <View style={[styles.modalContent, { elevation: 0 }]}>
                    <View style={[styles.successIconBox, { backgroundColor: 'rgba(37, 99, 235, 0.1)' }]}>
                        <Ionicons name="alert-circle-outline" size={50} color={COLORS.primary} />
                    </View>
                    <Text style={[styles.modalTitle, { color: themeMode.textPrimary }]}>Notice</Text>
                    <Text style={[styles.modalSub, { color: themeMode.textMuted }]}>{errorMsg}</Text>
                    <Cartbtn
                        text="Got it"
                        btnstyle={styles.modalBtn}
                        textstyle={styles.modalBtnText}
                        onPress={() => setShowErrorModal(false)}
                    />
                </View>
            </CustomModal>


        </View>
    );
};

const MethodCard = ({ method, selected, onSelect, themeMode }) => (
    <TouchableOpacity
        activeOpacity={0.8}
        onPress={onSelect}
        style={[styles.methodCard, { backgroundColor: themeMode.card, borderColor: selected ? COLORS.primary : themeMode.border, borderWidth: selected ? 2 : 1 }]}
    >
        <View style={[styles.iconBox, { backgroundColor: selected ? 'rgba(37, 99, 235, 0.1)' : 'transparent' }]}>
            <MaterialCommunityIcons name={method.icon} size={24} color={selected ? COLORS.primary : themeMode.textMuted} />
        </View>
        <View style={styles.methodInfo}>
            <Text style={[styles.methodTitle, { color: themeMode.textPrimary }]} numberOfLines={1} ellipsizeMode="tail">{method.title}</Text>
            <Text style={[styles.methodDetail, { color: themeMode.textMuted }]} numberOfLines={1} ellipsizeMode="tail">{method.detail}</Text>
        </View>
        {selected && (
            <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
        )}
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    maincontainer: { flex: 1 },
    scrollContent: { paddingHorizontal: 25, paddingBottom: 40 },
    amountHub: { marginTop: 10, alignItems: 'center' },
    largeInput: {
        fontSize: 38,
        fontFamily: FONTS.black,
        textAlign: 'center',
        height: 80, // 🔒 SYNC WITH BOX
        paddingHorizontal: 0, // 🔒 NO SIDE JUMPING
        includeFontPadding: false, // 🔒 PREVENT CUTTING
    },
    largeInputBox: {
        height: 80,
        borderWidth: 0,
        backgroundColor: 'transparent',
        elevation: 0,
        shadowOpacity: 0
    },
    centerLabel: {
        textAlign: 'center',
        width: '100%',
        marginLeft: 0,
        marginBottom: 20,
    },
    helperText: { fontSize: 13, fontFamily: FONTS.medium, marginTop: 10 },
    methodSection: { marginTop: 50 },
    sectionTitle: { fontSize: 16, fontFamily: FONTS.black, marginBottom: 20 },
    methodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 22,
        marginBottom: 14,
        elevation: 0,
        shadowOpacity: 0,
    },
    iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)' },
    methodInfo: { flex: 1, marginLeft: 15 },
    methodTitle: { fontSize: 15, fontFamily: FONTS.bold },
    methodDetail: { fontSize: 12, fontFamily: FONTS.medium, marginTop: 2 },
    deleteIcon: { padding: 10 },
    addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20, paddingVertical: 10 },
    addBtnText: { fontSize: 14, fontFamily: FONTS.semiBold, color: COLORS.primary, marginLeft: 8 },
    mainActionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
        elevation: 0,
        shadowOpacity: 0,
    },
    actionBtnText: { fontSize: 16, fontFamily: FONTS.black, color: '#FFFFFF' },
    disclaimer: { fontSize: 11, fontFamily: FONTS.medium, textAlign: 'center', marginTop: 20, lineHeight: 18, paddingHorizontal: 20 },
    emptyMethods: { alignItems: 'center', paddingVertical: 30, opacity: 0.5 },
    emptyText: { fontSize: 13, fontFamily: FONTS.medium, marginTop: 10 },
    modalContent: { alignItems: 'center', paddingHorizontal: 10, elevation: 0, shadowOpacity: 0 },
    successIconBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(16, 185, 129, 0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    modalTitle: { fontSize: 20, fontFamily: FONTS.black, marginBottom: 10 },
    modalSub: { fontSize: 14, fontFamily: FONTS.medium, textAlign: 'center', marginBottom: 30, paddingHorizontal: 10 },
    modalBtn: {
        backgroundColor: COLORS.primary,
        width: 240, // 🔒 FIXED WIDTH FOR MODAL STABILITY
        height: 55, // 🔒 STANDARD HEIGHT
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 0,
        shadowOpacity: 0,
        borderRadius: 14,
    },
    modalBtnText: {
        fontSize: 18, // 🔒 LARGER TEXT
        fontFamily: FONTS.black, // 🔒 BOLD & FULL LOOK
        color: '#FFFFFF'
    },
    modalActionRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
    halfBtn: {
        flex: 0.48,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 0,
        shadowOpacity: 0,
    },
    halfBtnText: { fontSize: 15, fontFamily: FONTS.bold, color: '#FFFFFF' }
});



export default Withdraw;


