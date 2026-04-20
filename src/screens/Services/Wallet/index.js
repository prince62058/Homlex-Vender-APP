import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, ActivityIndicator, FlatList, ScrollView, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, FONTS } from '../../../constants';
import { fetchWalletThunk, fetchTransactionsThunk, resetWalletStatus, fetchWithdrawalRequestsThunk } from '../../../redux/homelyx/slices/wallet/walletSlice';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import AppHeader from '../../../component/AppHeader';
import { useTheme } from '../../../utils/useTheme';
import { RNToasty } from 'react-native-toasty';
import CustomModal from '../../../component/CustomModal';

const getIconConfig = (type) => {
    switch (type) {
        case 'COMMISSION_EARNED':
            return { icon: 'receipt-outline', bg: 'rgba(16, 185, 129, 0.08)', color: '#10b981' };
        case 'WITHDRAWAL_REQUESTED':
            return { icon: 'time-outline', bg: 'rgba(249, 115, 22, 0.08)', color: '#f97316' };
        case 'WITHDRAWAL_APPROVED':
            return { icon: 'checkmark-circle-outline', bg: 'rgba(16, 185, 129, 0.08)', color: '#10b981' };
        case 'WITHDRAWAL_REJECTED':
            return { icon: 'close-circle-outline', bg: 'rgba(239, 68, 68, 0.08)', color: '#ef4444' };
        case 'REFUND_CREDIT':
            return { icon: 'refresh-circle-outline', bg: 'rgba(37, 99, 235, 0.08)', color: '#2563eb' };
        default:
            return { icon: 'receipt-outline', bg: 'rgba(37, 99, 235, 0.08)', color: '#2563eb' };
    }
};

const TransactionItem = ({ item, themeMode, onPress }) => {
    const config = getIconConfig(item.transactionType);
    const isEarning = item.transactionType === 'COMMISSION_EARNED' || item.transactionType === 'REFUND_CREDIT';
    const dateObj = new Date(item.createdAt);
    const formattedDate = dateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={[styles.transItem, { borderColor: themeMode.border }]}
        >
            <View style={[styles.transIconBox, { backgroundColor: config.bg }]}>
                <Ionicons name={config.icon} size={18} color={config.color} />
            </View>
            <View style={styles.transInfo}>
                <Text style={[styles.transTitle, { color: themeMode.textPrimary }]} numberOfLines={1}>
                    {item.description || (isEarning ? "Expert Payout" : "Withdrawal Request")}
                </Text>
                <Text style={[styles.transDate, { color: themeMode.textMuted }]}>{formattedDate}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.transAmount, { color: isEarning ? '#10b981' : themeMode.textPrimary }]}>
                    {isEarning ? '+' : '-'}₹{item.amount || 0}
                </Text>
                {!isEarning && (
                    <View style={[styles.statusBadge, { backgroundColor: `${config.color}15` }]}>
                        <Text style={[styles.statusText, { color: config.color }]}>{item.status}</Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

const WithdrawalRequestItem = ({ item, themeMode, onPress }) => {
    const dateObj = new Date(item.requestedAt || item.createdAt);
    const formattedDate = dateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    let statusColor = '#f97316';
    let statusIcon = 'time-outline';

    if (item.status === 'APPROVED') { statusColor = '#10b981'; statusIcon = 'checkmark-circle-outline'; }
    if (item.status === 'REJECTED') { statusColor = '#ef4444'; statusIcon = 'close-circle-outline'; }
    if (item.status === 'COMPLETED') { statusColor = '#2563eb'; statusIcon = 'checkbox-outline'; }

    const bankStr = item.bankDetails?.bankName || item.bankDetails?.upiId || 'Payout';

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={[styles.transItem, { borderColor: themeMode.border }]}
        >
            <View style={[styles.transIconBox, { backgroundColor: `${statusColor}15` }]}>
                <Ionicons name={statusIcon} size={18} color={statusColor} />
            </View>
            <View style={styles.transInfo}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.transTitle, { color: themeMode.textPrimary }]} numberOfLines={1}>
                        Withdrawal to {bankStr}
                    </Text>
                </View>
                <Text style={[styles.transDate, { color: themeMode.textMuted }]}>{formattedDate}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.transAmount, { color: themeMode.textPrimary }]}>
                    -₹{item.amount || 0}
                </Text>
                <View style={[styles.statusBadge, { backgroundColor: `${statusColor}15` }]}>
                    <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const DetailRow = ({ label, value, themeMode, icon, color }) => (
    <View style={styles.detailRow}>
        <View style={[styles.detailIconBox, { backgroundColor: `${color || '#2563eb'}06` }]}>
            <Ionicons name={icon || 'information-circle-outline'} size={16} color={color || '#2563eb'} />
        </View>
        <View style={styles.detailTextContainer}>
            <Text style={[styles.detailLabel, { color: themeMode.textMuted }]}>{label}</Text>
            <Text style={[styles.detailValue, { color: themeMode.textPrimary }]}>{value || '---'}</Text>
        </View>
    </View>
);

const Wallet = ({ navigation }) => {
    const { isDark, themeMode } = useTheme();
    const [activeTab, setActiveTab] = useState('earnings');
    const dispatch = useDispatch();
    const [withdrawStatus, setWithdrawStatus] = useState('ALL');

    const {
        walletData,
        transactions,
        withdrawalRequests,
        status,
        error,
        isFetchingMore,
        page,
        totalPages,
        withdrawPage,
        withdrawTotalPages
    } = useSelector(state => state.homelyx_wallet || {});

    const [selectedItem, setSelectedItem] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    const totalEarnings = walletData?.totalEarning || 0;
    const balance = walletData?.balance || 0;
    const pendingWithdrawn = walletData?.pendingWithdrawn || 0;

    useFocusEffect(
        useCallback(() => {
            dispatch(fetchWalletThunk());
            if (activeTab === 'earnings') {
                dispatch(fetchTransactionsThunk({ type: 'COMMISSION_EARNED', page: 1 }));
            } else {
                dispatch(fetchWithdrawalRequestsThunk({ status: withdrawStatus, page: 1 }));
            }
        }, [dispatch, activeTab, withdrawStatus])
    );

    useEffect(() => {
        if (status === 'failed' && error) {
            RNToasty.Error({ title: String(error) });
            dispatch(resetWalletStatus());
        }
    }, [status, error, dispatch]);

    const loadMore = () => {
        if (!isFetchingMore) {
            if (activeTab === 'earnings' && page < totalPages) {
                dispatch(fetchTransactionsThunk({ type: 'COMMISSION_EARNED', page: page + 1 }));
            } else if (activeTab === 'withdrawals' && withdrawPage < withdrawTotalPages) {
                dispatch(fetchWithdrawalRequestsThunk({ status: withdrawStatus, page: withdrawPage + 1 }));
            }
        }
    };

    const renderHeader = () => (
        <View>
            <LinearGradient
                colors={isDark ? ['#1e3a8a', '#1e40af'] : ['#1978BD', '#4DA3E3']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.balanceCard}
            >
                <View style={styles.cardHeader}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.balanceLabel}>Main Balance</Text>
                        <Text style={styles.balanceValue}>₹{balance.toLocaleString()}</Text>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.withdrawBtn}
                        onPress={() => navigation.navigate("Withdraw")}
                    >
                        <Ionicons name="wallet-outline" size={14} color={COLORS.primary} />
                        <Text style={styles.withdrawText}>Withdraw</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.cardFooter}>
                    <View style={styles.footerStat}>
                        <Text style={styles.footerLabel}>Total Earned</Text>
                        <Text style={styles.footerValue}>₹{totalEarnings.toLocaleString()}</Text>
                    </View>
                    <View style={styles.footerDivider} />
                    <View style={styles.footerStat}>
                        <Text style={styles.footerLabel}>Pending</Text>
                        <Text style={styles.footerValue}>₹{pendingWithdrawn.toLocaleString()}</Text>
                    </View>
                </View>
            </LinearGradient>

            <View style={styles.statLine}>
                <View style={styles.miniStat}>
                    <Ionicons name="shield-checkmark" size={14} color="#10b981" />
                    <Text style={[styles.miniStatText, { color: themeMode.textPrimary }]}>Verified Expert</Text>
                </View>
            </View>

            <View style={[styles.tabContainer, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }]}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => setActiveTab('earnings')}
                    style={[styles.tabButton, activeTab === 'earnings' && styles.activeTab]}
                >
                    <Text style={[styles.tabText, { color: activeTab === 'earnings' ? '#FFFFFF' : themeMode.textMuted }]}>
                        Earnings
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => setActiveTab('withdrawals')}
                    style={[styles.tabButton, activeTab === 'withdrawals' && styles.activeTab]}
                >
                    <Text style={[styles.tabText, { color: activeTab === 'withdrawals' ? '#FFFFFF' : themeMode.textMuted }]}>
                        Withdrawals
                    </Text>
                </TouchableOpacity>
            </View>

            {activeTab === 'withdrawals' && (
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterContainer}
                >
                    {['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'].map((st) => (
                        <TouchableOpacity
                            key={st}
                            activeOpacity={0.7}
                            onPress={() => setWithdrawStatus(st)}
                            style={[
                                styles.filterChip,
                                withdrawStatus === st && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }
                            ]}
                        >
                            <Text style={[
                                styles.filterText,
                                { color: withdrawStatus === st ? '#FFFFFF' : themeMode.textMuted }
                            ]}>
                                {st}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            )}
        </View>
    );

    const renderFooter = () => {
        if (!isFetchingMore) return <View style={{ height: 100 }} />;
        return (
            <View style={{ paddingVertical: 20 }}>
                <ActivityIndicator color={COLORS.primary} />
            </View>
        );
    };

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="My Wallet" showBack={false} />

            {/* Keep FlatList mounted to prevent scroll reset in horizontal filters */}
            <FlatList
                    data={activeTab === 'earnings' ? transactions : withdrawalRequests}
                    keyExtractor={(item, index) => item._id || String(index)}
                    renderItem={({ item }) => (
                        activeTab === 'earnings' ? (
                            <TransactionItem
                                item={item}
                                themeMode={themeMode}
                                onPress={() => {
                                    setSelectedItem({ ...item, isWithdrawal: false });
                                    setShowDetailModal(true);
                                }}
                            />
                        ) : (
                            <WithdrawalRequestItem
                                item={item}
                                themeMode={themeMode}
                                onPress={() => {
                                    setSelectedItem({ ...item, isWithdrawal: true });
                                    setShowDetailModal(true);
                                }}
                            />
                        )
                    )}
                    ListHeaderComponent={renderHeader()}
                    ListFooterComponent={renderFooter}
                    ListEmptyComponent={
                        status === 'loading' && (activeTab === 'earnings' ? transactions.length === 0 : withdrawalRequests.length === 0) ? (
                            <View style={[styles.emptyContainer, { paddingVertical: 100 }]}>
                                <ActivityIndicator size="large" color={COLORS.primary} />
                            </View>
                        ) : (
                            <View style={styles.emptyContainer}>
                                <Ionicons name="receipt-outline" size={32} color={themeMode.textMuted} />
                                <Text style={[styles.emptySubtitle, { color: themeMode.textMuted }]}>
                                    No {activeTab} history yet
                                </Text>
                            </View>
                        )
                    }
                    contentContainerStyle={styles.scrollContent}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    showsVerticalScrollIndicator={false}
                />

            {/* --- DETAIL MODAL --- */}
            <CustomModal
                isVisible={showDetailModal}
                onBackdropPress={() => setShowDetailModal(false)}
                containerStyle={{ alignItems: 'stretch', paddingHorizontal: 20 }}
            >
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={[styles.modalTitle, { color: themeMode.textPrimary }]}>
                            {selectedItem?.isWithdrawal ? 'Withdrawal Details' : 'Transaction Details'}
                        </Text>
                        <TouchableOpacity onPress={() => setShowDetailModal(false)}>
                            <Ionicons name="close-circle" size={28} color={themeMode.textMuted} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: Dimensions.get('window').height * 0.7 }}>
                        <View style={styles.amountBanner}>
                            <Text style={[styles.bannerAmount, { color: selectedItem?.transactionType === 'COMMISSION_EARNED' ? '#10b981' : themeMode.textPrimary }]}>
                                {selectedItem?.isWithdrawal ? '-' : '+'}₹{selectedItem?.transactionType === 'COMMISSION_EARNED' ? selectedItem?.netAmount : (selectedItem?.commissionAmount || selectedItem?.amount || 0)}
                            </Text>
                            <View style={[styles.statusBadgeLarge, { backgroundColor: `${selectedItem?.isWithdrawal ? '#f97316' : '#10b981'}15` }]}>
                                <Text style={[styles.statusTextLarge, { color: selectedItem?.isWithdrawal ? '#f97316' : '#10b981' }]}>
                                    {selectedItem?.status || selectedItem?.transactionType?.replace('_', ' ') || 'SUCCESS'}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.detailsContainer}>
                            <DetailRow
                                label="Date & Time"
                                icon="calendar-outline"
                                value={new Date(selectedItem?.requestedAt || selectedItem?.createdAt).toLocaleString('en-IN', {
                                    day: '2-digit', month: 'short', year: 'numeric',
                                    hour: '2-digit', minute: '2-digit'
                                })}
                                themeMode={themeMode}
                            />

                            {selectedItem?.transactionType === 'COMMISSION_EARNED' ? (
                                <>
                                    <View style={styles.detailDivider} />
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
                                        <Text style={[styles.detailSectionTitle, { color: themeMode.textPrimary, marginBottom: 0 }]}>Order Info</Text>
                                        <View style={[styles.typeBadge, { backgroundColor: `${COLORS.primary}15` }]}>
                                            <Text style={styles.typeText}>{selectedItem?.orderType || 'GENERAL'}</Text>
                                        </View>
                                    </View>

                                    <DetailRow
                                        label="Description"
                                        icon="document-text-outline"
                                        value={selectedItem?.description}
                                        themeMode={themeMode}
                                    />

                                    {selectedItem?.amount > 0 && (
                                        <DetailRow
                                            label="Order Total"
                                            icon="cart-outline"
                                            value={`₹${selectedItem?.amount}`}
                                            themeMode={themeMode}
                                        />
                                    )}

                                    <DetailRow
                                        label="Admin Commission"
                                        icon="cut-outline"
                                        value={`₹${selectedItem?.commissionAmount} (${selectedItem?.commissionPercentage || 0}%)`}
                                        color="#ef4444"
                                        themeMode={themeMode}
                                    />

                                    <DetailRow
                                        label="Your Net Earning"
                                        icon="cash-outline"
                                        value={`₹${selectedItem?.netAmount}`}
                                        color="#10b981"
                                        themeMode={themeMode}
                                    />

                                    {(selectedItem?.orderId || selectedItem?.metadata?.productId || selectedItem?.metadata?.quantity || selectedItem?.metadata?.settledAt) && (
                                        <>
                                            <View style={styles.detailDivider} />
                                            <Text style={[styles.detailSectionTitle, { color: themeMode.textPrimary }]}>Metadata</Text>

                                            {selectedItem?.orderId && (
                                                <DetailRow
                                                    label="Order ID"
                                                    icon="pricetag-outline"
                                                    value={selectedItem?.orderId}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                            {selectedItem?.metadata?.productId && (
                                                <DetailRow
                                                    label="Product ID"
                                                    icon="barcode-outline"
                                                    value={selectedItem?.metadata?.productId}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                            {selectedItem?.metadata?.quantity && (
                                                <DetailRow
                                                    label="Quantity"
                                                    icon="layers-outline"
                                                    value={String(selectedItem?.metadata?.quantity)}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                            {selectedItem?.metadata?.settledAt && (
                                                <DetailRow
                                                    label="Settled At"
                                                    icon="checkmark-done-circle-outline"
                                                    value={new Date(selectedItem?.metadata?.settledAt).toLocaleString()}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                        </>
                                    )}
                                </>
                            ) : !selectedItem?.isWithdrawal ? (
                                <>
                                    <DetailRow
                                        label="Description"
                                        icon="document-text-outline"
                                        value={selectedItem?.description || 'Service Earning'}
                                        themeMode={themeMode}
                                    />
                                    <DetailRow
                                        label="Transaction ID"
                                        icon="finger-print-outline"
                                        value={selectedItem?._id}
                                        themeMode={themeMode}
                                    />
                                </>
                            ) : (
                                <>
                                    <View style={styles.detailDivider} />
                                    <Text style={[styles.detailSectionTitle, { color: themeMode.textPrimary }]}>Payout Destination</Text>

                                    {selectedItem?.bankDetails?.upiId ? (
                                        <DetailRow
                                            label="UPI ID"
                                            icon="qr-code-outline"
                                            value={selectedItem?.bankDetails?.upiId}
                                            themeMode={themeMode}
                                        />
                                    ) : (
                                        <>
                                            {selectedItem?.bankDetails?.bankName && (
                                                <DetailRow
                                                    label="Bank Name"
                                                    icon="business-outline"
                                                    value={selectedItem?.bankDetails?.bankName}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                            {selectedItem?.bankDetails?.accountHolderName && (
                                                <DetailRow
                                                    label="Account Holder"
                                                    icon="person-outline"
                                                    value={selectedItem?.bankDetails?.accountHolderName}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                            {selectedItem?.bankDetails?.ifscCode && (
                                                <DetailRow
                                                    label="IFSC Code"
                                                    icon="code-working-outline"
                                                    value={selectedItem?.bankDetails?.ifscCode}
                                                    themeMode={themeMode}
                                                />
                                            )}
                                        </>
                                    )}

                                    <View style={styles.detailDivider} />
                                    <Text style={[styles.detailSectionTitle, { color: themeMode.textPrimary }]}>Processing Info</Text>

                                    <DetailRow
                                        label="Request ID"
                                        icon="pricetag-outline"
                                        value={selectedItem?._id}
                                        themeMode={themeMode}
                                    />
                                    {selectedItem?.transactionRef && (
                                        <DetailRow
                                            label="Reference ID"
                                            icon="link-outline"
                                            value={selectedItem?.transactionRef}
                                            themeMode={themeMode}
                                        />
                                    )}
                                    {selectedItem?.processedAt && (
                                        <DetailRow
                                            label="Processed At"
                                            icon="checkmark-done-circle-outline"
                                            value={new Date(selectedItem?.processedAt).toLocaleString()}
                                            themeMode={themeMode}
                                        />
                                    )}
                                    {selectedItem?.rejectionReason && (
                                        <DetailRow
                                            label="Rejection Reason"
                                            icon="alert-circle-outline"
                                            value={selectedItem?.rejectionReason}
                                            color="#ef4444"
                                            themeMode={themeMode}
                                        />
                                    )}
                                </>
                            )}
                        </View>
                    </ScrollView>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => setShowDetailModal(false)}
                        style={styles.modalCloseBtn}
                    >
                        <Text style={styles.modalCloseText}>Dismiss Details</Text>
                    </TouchableOpacity>
                </View>
            </CustomModal>
        </View>
    );
};

const styles = StyleSheet.create({
    maincontainer: { flex: 1 },
    scrollContent: {
        paddingTop: 15,
        paddingHorizontal: 20,
        paddingBottom: 120
    },
    balanceCard: {
        borderRadius: 22,
        padding: 22,
        marginTop: 20,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    balanceLabel: {
        fontSize: 12,
        fontFamily: FONTS.semiBold,
        color: 'rgba(255,255,255,0.7)',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    balanceValue: {
        fontSize: 34,
        fontFamily: FONTS.black,
        color: '#FFFFFF',
        marginTop: 2,
    },
    withdrawBtn: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 6,
    },
    withdrawText: {
        fontSize: 14,
        fontFamily: FONTS.black,
        color: COLORS.primary,
        marginLeft: 8,
    },
    cardFooter: {
        flexDirection: 'row',
        marginTop: 20,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.15)',
    },
    footerStat: {
        flex: 1,
    },
    footerDivider: {
        width: 1,
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.15)',
        marginHorizontal: 15,
    },
    footerLabel: {
        fontSize: 10,
        fontFamily: FONTS.semiBold,
        color: 'rgba(255,255,255,0.6)',
        textTransform: 'uppercase',
    },
    footerValue: {
        fontSize: 15,
        fontFamily: FONTS.black,
        color: '#FFFFFF',
        marginTop: 2,
    },
    statLine: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        paddingHorizontal: 5,
    },
    miniStat: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniStatText: {
        fontSize: 12,
        fontFamily: FONTS.semiBold,
        marginLeft: 6,
    },
    tabContainer: {
        flexDirection: 'row',
        marginTop: 35,
        padding: 5,
        borderRadius: 20,
        marginHorizontal: 2,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 15,
    },
    activeTab: {
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
    },
    tabText: {
        fontSize: 14,
        fontFamily: FONTS.bold,
    },
    transItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
    },
    transIconBox: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    transInfo: {
        flex: 1,
        marginLeft: 12,
    },
    transTitle: {
        fontSize: 14,
        fontFamily: FONTS.bold,
    },
    transDate: {
        fontSize: 11,
        fontFamily: FONTS.medium,
        marginTop: 2,
    },
    transAmount: {
        fontSize: 15,
        fontFamily: FONTS.black,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 4,
    },
    statusText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        textTransform: 'uppercase',
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 30,
        opacity: 0.5,
    },
    emptySubtitle: {
        fontSize: 13,
        fontFamily: FONTS.medium,
        marginTop: 10,
    },
    filterContainer: {
        paddingVertical: 20,
        paddingHorizontal: 2,
    },
    filterChip: {
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: 15,
        borderWidth: 1.5,
        borderColor: 'rgba(0,0,0,0.08)',
        marginRight: 10,
        backgroundColor: 'transparent',
    },
    filterText: {
        fontSize: 12,
        fontFamily: FONTS.bold,
        textTransform: 'uppercase',
    },
    // Modal Styles
    modalContent: {
        paddingVertical: 10,
        alignItems: 'stretch',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingHorizontal: 0,
    },
    modalTitle: {
        fontSize: 18,
        fontFamily: FONTS.black,
    },
    amountBanner: {
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 18,
        backgroundColor: 'rgba(0,0,0,0.02)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
    },
    bannerAmount: {
        fontSize: 30,
        fontFamily: FONTS.black,
        letterSpacing: -0.5,
    },
    statusBadgeLarge: {
        paddingHorizontal: 14,
        paddingVertical: 4,
        borderRadius: 8,
        marginTop: 8,
    },
    statusTextLarge: {
        fontSize: 11,
        fontFamily: FONTS.black,
        textTransform: 'uppercase',
    },
    detailsContainer: {
        paddingHorizontal: 0,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    detailIconBox: {
        width: 38,
        height: 38,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    detailTextContainer: {
        flex: 1,
        marginLeft: 14,
        paddingTop: 1,
    },
    detailLabel: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        textTransform: 'uppercase',
        letterSpacing: 0.4,
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 13,
        fontFamily: FONTS.semiBold,
        lineHeight: 18,
    },
    detailDivider: {
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.05)',
        marginVertical: 8,
        marginBottom: 20,
    },
    detailSectionTitle: {
        fontSize: 13,
        fontFamily: FONTS.black,
        marginBottom: 15,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    typeBadge: {
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 5,
    },
    typeText: {
        fontSize: 10,
        fontFamily: FONTS.black,
        color: COLORS.primary,
    },
    modalCloseBtn: {
        marginTop: 15,
        height: 52,
        borderRadius: 15,
        backgroundColor: 'rgba(37, 99, 235, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(37, 99, 235, 0.15)',
    },
    modalCloseText: {
        fontSize: 14,
        fontFamily: FONTS.black,
        color: COLORS.primary,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});

export default Wallet;
