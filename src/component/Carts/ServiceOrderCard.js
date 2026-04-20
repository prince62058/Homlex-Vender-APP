import React from 'react'
import { StyleSheet, Text, View, Dimensions, TouchableOpacity, useColorScheme, ActivityIndicator, Linking } from 'react-native'
import { COLORS, FONTS, Theme } from '../../constants'
import Ionicons from 'react-native-vector-icons/Ionicons'

const { width } = Dimensions.get("window")

/**
 * ServiceOrderCard
 * type prop:
 *   undefined / 'pending' → ACCEPT (green) + REJECT (red)
 *   'ongoing'             → COMPLETE (blue) + REJECT (red)
 *   'completed'/'history' → DETAILS only
 */
const ServiceOrderCard = ({ item, type, onAccept, onReject, onComplete, onPress, loading = false }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    // console.log('Rendering ServiceOrderCard for order:', item);

    const productTitle = item?.subCategoryId?.name || "Standard Service";
    const addressStr = item?.serviceLocation?.address || 'Location';
    const phoneNumber = item?.userId?.phoneNumber || '';
    const displayEarning = item?.finalPayableAmount || item?.totalAmount || '0';
    const displayDate = item?.serviceDate
        ? new Date(item.serviceDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
        : item?.createdAt
        ? new Date(item.createdAt).toLocaleDateString()
        : 'Just now';
    const timeSlot = item?.serviceTimeSlot || '';
    const isPaid = item?.paymentStatus === 'PAID';

    const openMaps = () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressStr)}`;
        Linking.openURL(url);
    }

    // --- Status Config ---
    const getStatusConfig = (status) => {
        switch (status?.toUpperCase()) {
            case 'PENDING':
                return { text: 'PENDING', color: '#f97316', bg: 'rgba(249,115,22,0.1)' };
            case 'ACCEPTED':
            case 'ONGOING':
                return { text: 'ONGOING', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' };
            case 'COMPLETED':
                return { text: 'COMPLETED', color: '#10b981', bg: 'rgba(16,185,129,0.1)' };
            case 'REJECTED':
            case 'CANCELLED':
                return { text: 'CANCELLED', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' };
            default:
                return { text: status || 'NEW', color: '#64748b', bg: 'rgba(100,116,139,0.1)' };
        }
    };

    const statusConfig = getStatusConfig(item?.partnerBookingStatus || item?.status);

    // ─── Render Footer Buttons based on type ────────────────────────────────
    const renderButtons = () => {
        if (type === 'ongoing') {
            return (
                <View style={styles.btnGroup}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onReject}
                        disabled={loading}
                        style={[styles.actionButton, styles.rejectBtn]}
                    >
                        <Ionicons name="close" size={13} color="#fff" />
                        <Text style={styles.actionText}>REJECT</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onComplete}
                        disabled={loading}
                        style={[styles.actionButton, styles.completeBtn]}
                    >
                        {loading ? (
                            <ActivityIndicator size="small" color="#FFF" />
                        ) : (
                            <>
                                <Ionicons name="checkmark-done" size={13} color="#fff" />
                                <Text style={styles.actionText}>COMPLETE</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            );
        }

        if (type === 'completed' || type === 'history') {
            return (
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onPress}
                    style={[styles.actionButton, { backgroundColor: '#0f172a', paddingHorizontal: 20 }]}
                >
                    <Text style={styles.actionText}>DETAILS</Text>
                </TouchableOpacity>
            );
        }

        // Default: PENDING → REJECT + ACCEPT
        return (
            <View style={styles.btnGroup}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onReject}
                    disabled={loading}
                    style={[styles.actionButton, styles.rejectBtn]}
                >
                    <Ionicons name="close" size={13} color="#fff" />
                    <Text style={styles.actionText}>REJECT</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onAccept}
                    disabled={loading}
                    style={[styles.actionButton, styles.acceptBtn]}
                >
                    {loading ? (
                        <ActivityIndicator size="small" color="#FFF" />
                    ) : (
                        <>
                            <Ionicons name="checkmark" size={13} color="#fff" />
                            <Text style={styles.actionText}>ACCEPT</Text>
                        </>
                    )}
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            style={[
                styles.cardContainer,
                {
                    backgroundColor: isDark ? '#1e293b' : COLORS.white,
                    borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9',
                }
            ]}
        >
            {/* Header */}
            <View style={styles.headerRow}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, marginRight: 8 }}>
                    <View style={[styles.idBadge, { backgroundColor: isDark ? '#1e3a8a' : '#eff6ff', flexShrink: 1 }]}>
                        <Text style={[styles.idText, { color: isDark ? '#60a5fa' : '#2563eb' }]} numberOfLines={1} selectable={true}>
                            {item?.orderId || item?.bookingId || item?._id || 'NEW'}
                        </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg, flexShrink: 0 }]}>
                        <Text style={[styles.statusText, { color: statusConfig.color }]}>{statusConfig.text}</Text>
                    </View>
                    {isPaid && (
                        <View style={[styles.paidBadge, { flexShrink: 0 }]}>
                            <Text style={styles.paidText}>✓ PAID</Text>
                        </View>
                    )}
                </View>
                <View style={{ flexShrink: 0 }}>
                    <Text style={[styles.dateText, { color: themeMode.textSecondary }]}>{displayDate}</Text>
                </View>
            </View>

            {/* Content */}
            <View style={styles.contentRow}>
                <View style={[styles.iconContainer, { backgroundColor: isDark ? '#334155' : '#f8fafc' }]}>
                    <Ionicons name="construct-outline" size={24} color={COLORS.primary} />
                </View>
                <View style={styles.textContainer}>
                    <Text style={[styles.title, { color: themeMode.textPrimary }]} numberOfLines={1}>
                        {productTitle}
                    </Text>
                    {timeSlot ? (
                        <View style={styles.metaRow}>
                            <Ionicons name="time-outline" size={13} color="#10b981" />
                            <Text style={[styles.metaText, { color: '#10b981' }]} numberOfLines={1}>{timeSlot}</Text>
                        </View>
                    ) : null}
                    <View style={styles.metaRow}>
                        <Ionicons name="location-outline" size={13} color="#94a3b8" />
                        <Text style={styles.locationText} numberOfLines={1}>{addressStr}</Text>
                    </View>
                </View>
            </View>

            {/* Quick Actions — Call, Maps, WhatsApp */}
            {phoneNumber ? (
                <View style={styles.quickActionsRow}>
                    <TouchableOpacity
                        onPress={() => Linking.openURL(`tel:${phoneNumber}`)}
                        style={[styles.miniActionBtn, { backgroundColor: '#f0fdf4' }]}
                    >
                        <Ionicons name="call" size={16} color="#16a34a" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={openMaps}
                        style={[styles.miniActionBtn, { backgroundColor: '#eff6ff' }]}
                    >
                        <Ionicons name="navigate" size={16} color="#2563eb" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => Linking.openURL(`whatsapp://send?phone=91${phoneNumber}`)}
                        style={[styles.miniActionBtn, { backgroundColor: '#fef2f2' }]}
                    >
                        <Ionicons name="logo-whatsapp" size={16} color="#dc2626" />
                    </TouchableOpacity>
                </View>
            ) : <View style={{ marginBottom: 12 }} />}

            {/* Footer — Earning + Action Buttons */}
            <View style={styles.footerRow}>
                <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>EARNING</Text>
                    <Text style={[styles.priceValue, { color: themeMode.textPrimary }]}>₹{displayEarning}</Text>
                </View>
                {renderButtons()}
            </View>
        </TouchableOpacity>
    )
}

export default ServiceOrderCard;

const styles = StyleSheet.create({
    cardContainer: {
        width: width * 0.92,
        padding: 16,
        borderRadius: 24,
        marginBottom: 16,
        alignSelf: 'center',
        borderWidth: 1,
        elevation: 4,
        shadowColor: "#64748b",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    idBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    idText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        letterSpacing: 0.3,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 9,
        fontFamily: FONTS.black,
        letterSpacing: 0.3,
    },
    paidBadge: {
        backgroundColor: 'rgba(16,185,129,0.12)',
        paddingHorizontal: 7,
        paddingVertical: 3,
        borderRadius: 6,
    },
    paidText: {
        fontSize: 9,
        fontFamily: FONTS.bold,
        color: '#10b981',
        letterSpacing: 0.5,
    },
    dateText: {
        fontSize: 11,
        fontFamily: FONTS.medium,
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    iconContainer: {
        width: 46,
        height: 46,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontFamily: FONTS.bold,
        marginBottom: 4,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 3,
    },
    metaText: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        marginLeft: 4,
    },
    locationText: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        color: '#94a3b8',
        marginLeft: 4,
        flex: 1,
    },
    quickActionsRow: {
        flexDirection: 'row',
        marginBottom: 14,
    },
    miniActionBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.04)',
        paddingTop: 12,
    },
    priceContainer: {
        flex: 1,
    },
    priceLabel: {
        fontSize: 9,
        fontFamily: FONTS.medium,
        color: '#cbd5e1',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    priceValue: {
        fontSize: 18,
        fontFamily: FONTS.bold,
    },
    // ─── Button Styles ────────────────────────────────────────────────────────
    btnGroup: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 10,
        justifyContent: 'center',
        minWidth: 85,
    },
    acceptBtn: {
        backgroundColor: '#22c55e',
    },
    rejectBtn: {
        backgroundColor: '#ef4444',
    },
    completeBtn: {
        backgroundColor: '#3b82f6',
    },
    actionText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontFamily: FONTS.bold,
        letterSpacing: 0.5,
    },
})
