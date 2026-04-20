import React from 'react'
import { StyleSheet, Text, View, Dimensions, Image, TouchableOpacity, Linking, useColorScheme, ActivityIndicator } from 'react-native'
import { COLORS, FONTS, SIZES, Theme, icons } from '../../constants'
import Ionicons from 'react-native-vector-icons/Ionicons'

const { width } = Dimensions.get("window")

const DetailedServiceCard = ({
    item,
    statusText,
    onPress,
    onAction,
    loading = false,
    disabled = false
}) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const status = item?.status?.toLowerCase();
    const serviceName = item?.serviceId?.serviceName || item?.product?.[0]?.productId?.title || "Home Repair Service";
    const payout = item?.orderTotal || "0";
    const addressStr = `${item?.address?.address}, ${item?.address?.landmark}, ${item?.address?.city}`;

    // Status Styling
    const getStatusStyles = () => {
        switch (status) {
            case 'pending': return { bg: '#FFF7ED', text: '#EA580C', label: 'New Request' };
            case 'accepted': return { bg: '#EFF6FF', text: '#2563EB', label: 'Active Service' };
            case 'working': return { bg: '#F0F9FF', text: '#0284C7', label: 'In Progress' };
            case 'completed': return { bg: '#F0FDF4', text: '#16A34A', label: 'Completed' };
            default: return { bg: '#F8FAFC', text: '#475569', label: status };
        }
    }
    const statusStyle = getStatusStyles();

    const openMaps = () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressStr)}`;
        Linking.openURL(url);
    }

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            style={[
                styles.card,
                {
                    backgroundColor: themeMode.card,
                    borderColor: themeMode.border,
                    shadowColor: themeMode.shadow
                }
            ]}
        >
            {/* Header: ID and Status */}
            <View style={styles.header}>
                <View style={[styles.idContainer, { backgroundColor: isDark ? '#334155' : '#F1F5F9' }]}>
                    <Text style={[styles.idText, { color: themeMode.textPrimary }]}>#{item?._id?.slice(-8).toUpperCase()}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : statusStyle.bg }]}>
                    <View style={[styles.statusDot, { backgroundColor: statusStyle.text }]} />
                    <Text style={[styles.statusText, { color: statusStyle.text }]}>{statusStyle.label}</Text>
                </View>
            </View>

            {/* Content Section */}
            <View style={styles.content}>
                <View style={styles.infoRow}>
                    <View style={[styles.serviceIcon, { backgroundColor: isDark ? 'rgba(25, 120, 189, 0.1)' : '#E0F2FE' }]}>
                        <Ionicons name="construct-outline" size={24} color={COLORS.primary} />
                    </View>
                    <View style={styles.serviceInfo}>
                        <Text style={[styles.title, { color: themeMode.textPrimary }]} numberOfLines={1}>{serviceName}</Text>
                        <Text style={[styles.date, { color: themeMode.textMuted }]}>{item?.date}</Text>
                    </View>
                </View>

                {/* Address with Map Link */}
                <TouchableOpacity onPress={openMaps} style={styles.addressBox}>
                    <Ionicons name="location-sharp" size={16} color={COLORS.primary} />
                    <Text style={[styles.addressText, { color: themeMode.textSecondary }]} numberOfLines={2}>
                        {addressStr}
                    </Text>
                </TouchableOpacity>

                {/* Quick Actions (Call/Maps/WhatsApp) */}
                <View style={styles.quickActions}>
                    <TouchableOpacity
                        style={[styles.smallBtn, { backgroundColor: '#F0FDF4' }]}
                        onPress={() => Linking.openURL(`tel:${item?.mobile || item?.customerId?.phoneNumber}`)}
                    >
                        <Ionicons name="call" size={18} color="#16A34A" />
                        <Text style={[styles.smallBtnText, { color: '#16A34A' }]}>Call</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.smallBtn, { backgroundColor: '#EFF6FF' }]}
                        onPress={openMaps}
                    >
                        <Ionicons name="navigate" size={18} color="#2563EB" />
                        <Text style={[styles.smallBtnText, { color: '#2563EB' }]}>Maps</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.smallBtn, { backgroundColor: '#FDF2F8' }]}
                        onPress={() => Linking.openURL(`whatsapp://send?phone=91${item?.mobile || item?.customerId?.phoneNumber}`)}
                    >
                        <Ionicons name="logo-whatsapp" size={18} color="#DB2777" />
                        <Text style={[styles.smallBtnText, { color: '#DB2777' }]}>Chat</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Footer: Payout & Primary Action */}
            <View style={[styles.footer, { borderTopColor: themeMode.border }]}>
                <View style={styles.payoutBox}>
                    <Text style={[styles.payoutLabel, { color: themeMode.textMuted }]}>Expert Payout</Text>
                    <Text style={[styles.payoutValue, { color: themeMode.textPrimary }]}>₹ {payout}</Text>
                </View>

                {statusText && (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onAction}
                        disabled={disabled || loading}
                        style={[styles.mainBtn, { backgroundColor: COLORS.primary, opacity: disabled ? 0.6 : 1 }]}
                    >
                        {loading ? (
                            <ActivityIndicator size="small" color="#FFF" />
                        ) : (
                            <Text style={styles.mainBtnText}>{statusText}</Text>
                        )}
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    )
}

export default DetailedServiceCard;

const styles = StyleSheet.create({
    card: {
        width: width * 0.92,
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
        alignSelf: 'center',
        borderWidth: 1,
        elevation: 10,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    idContainer: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },
    idText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        letterSpacing: 0.5,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    statusText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        textTransform: 'uppercase',
        letterSpacing: 0.3,
    },
    content: {
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    serviceIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    serviceInfo: {
        flex: 1,
    },
    title: {
        fontSize: 17,
        fontFamily: FONTS.bold,
        marginBottom: 2,
    },
    date: {
        fontSize: 11,
        fontFamily: FONTS.medium,
    },
    addressBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.02)',
        padding: 10,
        borderRadius: 12,
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    addressText: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        marginLeft: 6,
        lineHeight: 18,
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    smallBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        width: (width * 0.92 - 64) / 3,
        justifyContent: 'center',
    },
    smallBtnText: {
        fontSize: 11,
        fontFamily: FONTS.bold,
        marginLeft: 4,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 16,
        borderTopWidth: 1,
    },
    payoutBox: {
        flex: 1,
    },
    payoutLabel: {
        fontSize: 10,
        fontFamily: FONTS.medium,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    payoutValue: {
        fontSize: 20,
        fontFamily: FONTS.black,
    },
    mainBtn: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 14,
        elevation: 4,
        minWidth: 120,
        alignItems: 'center',
    },
    mainBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontFamily: FONTS.bold,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
})
