import React, { useEffect, useState, useCallback } from 'react';
import {
    View, Text, StyleSheet, TouchableOpacity, FlatList,
    TextInput, ActivityIndicator, Alert, ScrollView, Dimensions
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import { fetchBanksThunk, addBankThunk, deleteBankThunk } from '../../../redux/homelyx/slices/bank/bankSlice';
import AppHeader from '../../../component/AppHeader';
import { useTheme } from '../../../utils/useTheme';
import { COLORS, FONTS } from '../../../constants';
import { RNToasty } from 'react-native-toasty';

const { width } = Dimensions.get('window');

// ─── Empty State ─────────────────────────────────────────────────────────────
const EmptyCard = ({ type, themeMode }) => (
    <View style={styles.emptyContainer}>
        <View style={[styles.emptyIconBox, { backgroundColor: themeMode.card }]}>
            <Ionicons name={type === 'UPI' ? 'qr-code-outline' : 'card-outline'} size={48} color="#94a3b8" />
        </View>
        <Text style={[styles.emptyTitle, { color: themeMode.textPrimary }]}>
            No {type === 'UPI' ? 'UPI ID' : 'Bank Account'} Found
        </Text>
        <Text style={[styles.emptySubtitle, { color: themeMode.textSecondary }]}>
            Add your payout details to receive payments directly in your account.
        </Text>
    </View>
);

// ─── Bank / UPI Card ─────────────────────────────────────────────────────────
const PaymentCard = ({ item, type, onDelete, themeMode, isDark }) => {
    const isUPI = type === 'UPI';
    return (
        <View style={[styles.payCard, {
            backgroundColor: isDark ? '#1e293b' : '#fff',
            borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9',
        }]}>
            {/* Left accent */}
            <View style={[styles.cardAccent, { backgroundColor: isUPI ? '#8b5cf6' : '#3b82f6' }]} />

            <View style={styles.cardContent}>
                <View style={[styles.cardIcon, { backgroundColor: isUPI ? 'rgba(139,92,246,0.1)' : 'rgba(59,130,246,0.1)' }]}>
                    <Ionicons name={isUPI ? 'qr-code' : 'card'} size={20} color={isUPI ? '#8b5cf6' : '#3b82f6'} />
                </View>

                <View style={{ flex: 1, paddingRight: 8 }}>
                    {isUPI ? (
                        <>
                            <Text style={[styles.cardTitle, { color: themeMode.textPrimary }]} numberOfLines={1} ellipsizeMode="tail">
                                {item.upiHolderName || 'UPI Account'}
                            </Text>
                            <Text style={[styles.cardSub, { color: themeMode.textSecondary }]} numberOfLines={1} ellipsizeMode="middle">
                                {item.upiId}
                            </Text>
                        </>
                    ) : (
                        <>
                            <Text style={[styles.cardTitle, { color: themeMode.textPrimary }]} numberOfLines={1} ellipsizeMode="tail">
                                {item.accountHolderName || 'Account Holder'}
                            </Text>
                            <Text style={[styles.cardSub, { color: themeMode.textSecondary }]} numberOfLines={1} ellipsizeMode="tail">
                                {item.bankName || 'Bank Account'} • ••••{item.accountLast4 || String(item.accountNumber || '').slice(-4)}
                            </Text>
                            <Text style={[styles.cardSub, { color: themeMode.textSecondary }]} numberOfLines={1}>
                                IFSC: {item.ifscCode}
                            </Text>
                        </>
                    )}
                    <View style={[styles.typeBadge, { backgroundColor: isUPI ? 'rgba(139,92,246,0.1)' : 'rgba(59,130,246,0.1)' }]}>
                        <Text style={[styles.typeBadgeText, { color: isUPI ? '#8b5cf6' : '#3b82f6' }]}>{type}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    onPress={() => onDelete(item._id)}
                    style={styles.deleteBtn}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Ionicons name="trash-outline" size={18} color="#ef4444" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

// ─── Input Field ─────────────────────────────────────────────────────────────
const Field = ({ label, value, onChangeText, placeholder, error, keyboardType = 'default', themeMode, isDark, autoCapitalize = 'sentences' }) => (
    <View style={{ marginBottom: 16 }}>
        <Text style={[styles.fieldLabel, { color: themeMode.textSecondary }]}>{label}</Text>
        <TextInput
            style={[styles.input, {
                backgroundColor: isDark ? '#1e293b' : '#f8fafc',
                color: themeMode.textPrimary,
                borderColor: error ? '#ef4444' : (isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0'),
                borderWidth: error ? 1.5 : 1,
            }]}
            placeholder={placeholder}
            placeholderTextColor="#94a3b8"
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
        />
        {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
);

// ─── Main Screen ─────────────────────────────────────────────────────────────
const MyBanks = ({ navigation }) => {
    const dispatch = useDispatch();
    const { isDark, themeMode } = useTheme();

    const { banks, upis, status, addStatus, deleteStatus } = useSelector(s => s.homelyx_bank || {});

    const [activeTab, setActiveTab] = useState('BANK'); // 'BANK' | 'UPI'
    const [modalVisible, setModalVisible] = useState(false);
    const [addType, setAddType] = useState('BANK');

    // Bank form fields
    const [accountHolderName, setAccountHolderName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifscCode, setIfscCode] = useState('');
    const [bankName, setBankName] = useState('');
    const [branchName, setBranchName] = useState('');

    // Validation state
    const [errors, setErrors] = useState({});

    // UPI form fields
    const [upiId, setUpiId] = useState('');
    const [upiHolderName, setUpiHolderName] = useState('');

    const resetForm = () => {
        setAccountHolderName(''); setAccountNumber('');
        setIfscCode(''); setBankName(''); setBranchName('');
        setUpiId(''); setUpiHolderName('');
        setErrors({});
    };

    useFocusEffect(useCallback(() => {
        dispatch(fetchBanksThunk('BANK'));
        dispatch(fetchBanksThunk('UPI'));
    }, [dispatch]));

    // ── Validation ──────────────────────────────────────────────────────────
    const validate = () => {
        let tempErrors = {};
        if (addType === 'UPI') {
            if (!upiId.trim()) tempErrors.upiId = 'UPI ID is required';
            else if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) tempErrors.upiId = 'Invalid UPI format (e.g. name@bank)';

            if (!upiHolderName.trim()) tempErrors.upiHolderName = 'Holder name is required';
        } else {
            if (!accountHolderName.trim()) tempErrors.accountHolderName = 'Holder name is required';

            if (!accountNumber.trim()) tempErrors.accountNumber = 'Account number is required';
            else if (accountNumber.trim().length < 9 || accountNumber.trim().length > 18) tempErrors.accountNumber = 'Invalid Account number (9-18 digits)';

            if (!ifscCode.trim()) tempErrors.ifscCode = 'IFSC code is required';
            else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode.trim().toUpperCase())) tempErrors.ifscCode = 'Invalid IFSC format (e.g. SBIN0001234)';

            if (!bankName.trim()) tempErrors.bankName = 'Bank name is required';
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    // ── Add ──────────────────────────────────────────────────────────────────
    const handleAdd = async () => {
        if (!validate()) return;

        let payload;
        if (addType === 'UPI') {
            payload = { paymentType: 'UPI', upiId: upiId.trim(), upiHolderName: upiHolderName.trim() };
        } else {
            payload = {
                paymentType: 'BANK',
                accountHolderName: accountHolderName.trim(),
                accountNumber: accountNumber.trim(),
                ifscCode: ifscCode.trim().toUpperCase(),
                bankName: bankName.trim(),
                branchName: branchName.trim(),
            };
        }

        try {
            await dispatch(addBankThunk(payload)).unwrap();
            setModalVisible(false);
            resetForm();
            setTimeout(() => {
                RNToasty.Success({ title: `${addType === 'UPI' ? 'UPI' : 'Bank'} added successfully!` });
                dispatch(fetchBanksThunk(addType));
            }, 500);
        } catch (err) {
            const errorMsg = typeof err === 'string' ? err : (err?.message || 'Failed to add bank');
            RNToasty.Error({ title: errorMsg });
        }
    };

    // ── Delete ───────────────────────────────────────────────────────────────
    const handleDelete = (bankId) => {
        Alert.alert(
            'Delete Account',
            'Are you sure you want to remove this payment method?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete', style: 'destructive',
                    onPress: async () => {
                        try {
                            await dispatch(deleteBankThunk({ bankId, paymentType: activeTab })).unwrap();
                            RNToasty.Success({ title: 'Removed successfully' });
                        } catch (err) {
                            RNToasty.Error({ title: err || 'Failed to delete' });
                        }
                    }
                }
            ]
        );
    };

    const currentData = activeTab === 'UPI' ? upis : banks;
    const isLoading = status === 'loading';
    const isAdding = addStatus === 'loading';

    return (
        <View style={[styles.container, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Payment Methods" />

            {/* ── Tab Row ── */}
            <View style={[styles.tabRow, { backgroundColor: themeMode.card }]}>
                {['BANK', 'UPI'].map(t => (
                    <TouchableOpacity
                        key={t}
                        activeOpacity={0.8}
                        style={[styles.tab, activeTab === t && styles.activeTab]}
                        onPress={() => setActiveTab(t)}
                    >
                        <Ionicons
                            name={t === 'UPI' ? 'qr-code' : 'card'}
                            size={15}
                            color={activeTab === t ? '#fff' : themeMode.textSecondary}
                        />
                        <Text style={[styles.tabText, { color: activeTab === t ? '#fff' : themeMode.textSecondary }]}>
                            {t === 'UPI' ? 'UPI IDs' : 'Bank Accounts'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* ── List ── */}
            {isLoading ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            ) : (
                <FlatList
                    data={currentData}
                    keyExtractor={(item, i) => item._id || String(i)}
                    contentContainerStyle={[
                        { padding: 16, paddingBottom: 120 },
                        currentData.length === 0 && { flex: 1, justifyContent: 'center' }
                    ]}
                    ListEmptyComponent={<EmptyCard type={activeTab} themeMode={themeMode} />}
                    renderItem={({ item }) => (
                        <PaymentCard
                            item={item}
                            type={activeTab}
                            onDelete={handleDelete}
                            themeMode={themeMode}
                            isDark={isDark}
                        />
                    )}
                />
            )}

            {/* ── FAB Add Button ── */}
            <TouchableOpacity
                activeOpacity={0.85}
                style={styles.fab}
                onPress={() => { setAddType(activeTab); setModalVisible(true); }}
            >
                <Ionicons name="add" size={26} color="#fff" />
            </TouchableOpacity>

            {/* ── Add Modal ── */}
            <Modal
                isVisible={modalVisible}
                onBackdropPress={() => !isAdding && setModalVisible(false)}
                onBackButtonPress={() => !isAdding && setModalVisible(false)}
                useNativeDriver
                style={{ margin: 0, justifyContent: 'flex-end' }}
            >
                <View style={[styles.modalBox, { backgroundColor: themeMode.card }]}>
                    <View style={styles.modalHandle} />
                    <Text style={[styles.modalTitle, { color: themeMode.textPrimary }]}>
                        Add {addType === 'UPI' ? 'UPI ID' : 'Bank Account'}
                    </Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {addType === 'UPI' ? (
                            <>
                                <Field label="UPI ID *" value={upiId}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^\w.@\-_]/g, ''); // Standard UPI chars only
                                        setUpiId(clean);
                                        if (errors.upiId) setErrors({ ...errors, upiId: null });
                                    }}
                                    error={errors.upiId}
                                    placeholder="e.g. 9876543210@upi" themeMode={themeMode} isDark={isDark} autoCapitalize="none" />
                                <Field label="Account Holder Name *" value={upiHolderName}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^a-zA-Z\s]/g, ''); // No emojis, no special chars
                                        setUpiHolderName(clean);
                                        if (errors.upiHolderName) setErrors({ ...errors, upiHolderName: null });
                                    }}
                                    error={errors.upiHolderName}
                                    placeholder="e.g. Rahul Sharma" themeMode={themeMode} isDark={isDark} />
                            </>
                        ) : (
                            <>
                                <Field label="Account Holder Name *" value={accountHolderName}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^a-zA-Z\s]/g, ''); // No emojis, no special chars
                                        setAccountHolderName(clean);
                                        if (errors.accountHolderName) setErrors({ ...errors, accountHolderName: null });
                                    }}
                                    error={errors.accountHolderName}
                                    placeholder="e.g. Rahul Sharma" themeMode={themeMode} isDark={isDark} />
                                <Field label="Account Number *" value={accountNumber}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^0-9]/g, '').slice(0, 18); // Digits only, MAX 18
                                        setAccountNumber(clean);
                                        if (errors.accountNumber) setErrors({ ...errors, accountNumber: null });
                                    }}
                                    error={errors.accountNumber}
                                    placeholder="e.g. 1234567890" keyboardType="numeric" themeMode={themeMode} isDark={isDark} autoCapitalize="none" />
                                <Field label="IFSC Code *" value={ifscCode}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^a-zA-Z0-9]/g, '').toUpperCase(); // Alphanumeric only
                                        setIfscCode(clean);
                                        if (errors.ifscCode) setErrors({ ...errors, ifscCode: null });
                                    }}
                                    error={errors.ifscCode}
                                    placeholder="e.g. SBIN0077" themeMode={themeMode} isDark={isDark} autoCapitalize="characters" />
                                <Field label="Bank Name *" value={bankName}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^a-zA-Z\s]/g, ''); // Clean bank name
                                        setBankName(clean);
                                        if (errors.bankName) setErrors({ ...errors, bankName: null });
                                    }}
                                    error={errors.bankName}
                                    placeholder="e.g. SBI" themeMode={themeMode} isDark={isDark} />
                                <Field label="Branch Name" value={branchName}
                                    onChangeText={(t) => {
                                        const clean = t.replace(/[^a-zA-Z\s\d]/g, '');
                                        setBranchName(clean);
                                    }}
                                    placeholder="e.g. Bhopal Main Branch" themeMode={themeMode} isDark={isDark} />
                            </>
                        )}
                    </ScrollView>

                    <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                        <TouchableOpacity
                            style={[styles.modalBtn, { backgroundColor: isDark ? '#1e293b' : '#f1f5f9', flex: 1 }]}
                            onPress={() => { setModalVisible(false); resetForm(); }}
                            disabled={isAdding}
                        >
                            <Text style={[styles.modalBtnText, { color: themeMode.textPrimary }]}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modalBtn, { backgroundColor: COLORS.primary, flex: 1.5, opacity: isAdding ? 0.7 : 1 }]}
                            onPress={handleAdd}
                            disabled={isAdding}
                        >
                            {isAdding ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text style={[styles.modalBtnText, { color: '#fff' }]}>
                                    Add {addType === 'UPI' ? 'UPI' : 'Bank'}
                                </Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, paddingBottom: 30 },
    tabRow: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginTop: 15,
        borderRadius: 15,
        padding: 5,
        elevation: 0,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 12,
        gap: 8,
    },
    activeTab: {
        backgroundColor: COLORS.primary,
        elevation: 0,
    },
    tabText: {
        fontSize: 13,
        fontFamily: FONTS.bold,
    },
    // --- Card Styles ---
    payCard: {
        flexDirection: 'row',
        borderRadius: 20,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        elevation: 0,
    },
    cardAccent: {
        width: 5,
        height: '100%',
    },
    cardContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    cardIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    cardTitle: {
        fontSize: 15,
        fontFamily: FONTS.bold,
    },
    cardSub: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        marginTop: 2,
    },
    typeBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 6,
    },
    typeBadgeText: {
        fontSize: 10,
        fontFamily: FONTS.black,
        textTransform: 'uppercase',
    },
    deleteBtn: {
        padding: 8,
    },
    // --- Input Styles ---
    fieldLabel: {
        fontSize: 13,
        fontFamily: FONTS.bold,
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        height: 52,
        borderRadius: 14,
        paddingHorizontal: 16,
        fontSize: 14,
        fontFamily: FONTS.medium,
    },
    errorText: {
        color: '#ef4444',
        fontSize: 11,
        fontFamily: FONTS.medium,
        marginTop: 4,
        marginLeft: 4,
    },
    // --- FAB & Modal ---
    fab: {
        position: 'absolute',
        right: 25,
        bottom: 40,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 0,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    modalBox: {
        paddingHorizontal: 25,
        paddingTop: 15,
        paddingBottom: 40,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        maxHeight: '85%',
    },
    modalHandle: {
        width: 40,
        height: 5,
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontFamily: FONTS.black,
        marginBottom: 25,
        textAlign: 'center',
    },
    modalBtn: {
        height: 55,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBtnText: {
        fontSize: 16,
        fontFamily: FONTS.bold,
    },
    // --- Empty State ---
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    emptyIconBox: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        textAlign: 'center',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        fontFamily: FONTS.medium,
        textAlign: 'center',
        lineHeight: 20,
        opacity: 0.7,
    },
});

export default MyBanks;
