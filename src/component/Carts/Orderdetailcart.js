import { StyleSheet, Text, View, Dimensions, TextInput, Image, TouchableOpacity, Linking, useColorScheme, ActivityIndicator } from 'react-native'
const { height, width } = Dimensions.get("window")
import React from 'react'
import { COLORS, FONTS, SIZES, Theme, icons, images } from '../../constants'
import Cartbtn from '../Cartbtn';

const Orderdetailcart = ({
    orderid,
    title = "Service Requested",
    price = "0",
    amount = "0",
    quantity = "1",
    total = "0",
    tax = "0",
    margin = "0",
    time,
    address,
    text,
    onPress,
    dateContent = true,
    boxstyle,
    productImage = images.profilepic,
    loadingIndicator = false,
    phone,
    disabled = false,
    cardPress,
    status, // Added status prop natively
}) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = React.useMemo(() => isDark ? Theme.dark : Theme.light, [isDark]);

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={cardPress}
            style={[
                styles.mainCard,
                {
                    backgroundColor: themeMode.card,
                    borderColor: themeMode.border,
                    shadowColor: themeMode.shadow,
                },
                boxstyle
            ]}
        >
            {/* Header: Order ID & Call Button */}
            <View style={styles.headerRow}>
                <View style={{ flex: 1, marginRight: 10, alignItems: 'flex-start' }}>
                    <View style={[styles.idBadge, { backgroundColor: isDark ? 'rgba(25, 120, 189, 0.15)' : COLORS.primaryLight }]}>
                        <Text style={[styles.ordernum, { color: COLORS.primary }]} selectable={true}>
                            {orderid || "ID: #000000"}
                        </Text>
                    </View>
                </View>

                {status && (
                    <View style={{ backgroundColor: status === 'PENDING' ? '#fff7ed' : status === 'COMPLETED' || status === 'DELIVERED' ? '#f0fdf4' : '#f0f9ff', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginLeft: 10 }}>
                        <Text style={{ ...FONTS.body5, color: status === 'PENDING' ? '#ea580c' : status === 'COMPLETED' || status === 'DELIVERED' ? '#16a34a' : '#0284c7', fontWeight: 'bold' }}>{status}</Text>
                    </View>
                )}

                {phone &&
                    <TouchableOpacity
                        style={[styles.callBtn, { backgroundColor: isDark ? COLORS.successDark : COLORS.successLight, marginLeft: 10 }]}
                        activeOpacity={0.7}
                        onPress={() => { Linking.openURL(`tel:${phone}`) }}
                    >
                        <Image source={icons.call} style={[styles.callIcon, { tintColor: isDark ? COLORS.successLight : COLORS.success }]} resizeMode='contain' />
                    </TouchableOpacity>
                }
            </View>

            {/* Product Info */}
            <View style={styles.productContainer}>
                <View style={styles.imageWrapper}>
                    <Image source={productImage} style={styles.productImg} resizeMode='cover' />
                </View>
                <View style={styles.infoWrapper}>
                    <Text style={[styles.productTitle, { color: themeMode.textPrimary }]} numberOfLines={2}>
                        {title}
                    </Text>
                    <View style={styles.priceRow}>
                        <Text style={[styles.priceText, { color: themeMode.textPrimary }]}>₹ {price}</Text>
                        <View style={[styles.dot, { backgroundColor: themeMode.textMuted }]} />
                        <Text style={[styles.qtyText, { color: themeMode.textSecondary }]}>Qty: {quantity}</Text>
                    </View>
                </View>
            </View>

            {/* Details Section */}
            {dateContent && (
                <View style={[styles.detailsSection, { borderTopColor: themeMode.border }]}>
                    {time && <DetailRow label="Date & Time" value={time} themeMode={themeMode} />}
                    <DetailRow label="Net Amount" value={`₹ ${amount}`} themeMode={themeMode} />
                    {Number(margin) > 0 && <DetailRow label="Discount" value={`- ₹ ${margin}`} themeMode={themeMode} valueStyle={{ color: COLORS.success }} />}
                    {tax !== "0" && <DetailRow label="Tax" value={`₹ ${tax}`} themeMode={themeMode} />}

                    <View style={[styles.divider, { backgroundColor: themeMode.border, opacity: 0.5 }]} />

                    <DetailRow
                        label="Total Amount"
                        value={`₹ ${total}`}
                        themeMode={themeMode}
                        labelStyle={styles.totalLabel}
                        valueStyle={[styles.totalValue, { color: COLORS.primary }]}
                    />

                    {address && (
                        <View style={styles.addressWrapper}>
                            <Text style={[styles.addressLabel, { color: themeMode.textMuted }]}>Address</Text>
                            <Text style={[styles.addressText, { color: themeMode.textSecondary }]}>{address}</Text>
                        </View>
                    )}
                </View>
            )}

            {/* Action Button */}
            {text && (
                <View style={styles.btnWrapper}>
                    <Cartbtn
                        text={text}
                        disabled={disabled}
                        loadingIndicator={loadingIndicator}
                        onPress={onPress}
                        btnstyle={{ marginTop: 12 }}
                    />
                </View>
            )}
        </TouchableOpacity>
    )
}

const DetailRow = React.memo(({ label, value, themeMode, labelStyle, valueStyle }) => (
    <View style={styles.detailRow}>
        <Text style={[styles.detailLabel, { color: themeMode.textMuted }, labelStyle]}>{label}</Text>
        <Text style={[styles.detailValue, { color: themeMode.textPrimary }, valueStyle]}>{value}</Text>
    </View>
));

const styles = StyleSheet.create({
    mainCard: {
        width: width * .92,
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        elevation: 4,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        alignSelf: 'center'
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    idBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    ordernum: {
        ...FONTS.body5,
        fontWeight: '700',
    },
    callBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    callIcon: {
        width: 18,
        height: 18,
    },
    productContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    imageWrapper: {
        width: 60,
        height: 60,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: 'rgba(0,0,0,0.05)',
    },
    productImg: {
        width: '100%',
        height: '100%',
    },
    infoWrapper: {
        flex: 1,
        marginLeft: 14,
    },
    productTitle: {
        ...FONTS.body3,
        fontWeight: '600',
        marginBottom: 4,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    priceText: {
        ...FONTS.body4,
        fontWeight: '700',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        marginHorizontal: 8,
        opacity: 0.3,
    },
    qtyText: {
        ...FONTS.body5,
    },
    divider: {
        height: 1,
        marginVertical: 12,
    },
    detailsSection: {
        borderTopWidth: 1,
        paddingTop: 12,
        marginTop: 4,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    detailLabel: {
        ...FONTS.body5,
    },
    detailValue: {
        ...FONTS.body5,
        fontWeight: '600',
    },
    totalLabel: {
        ...FONTS.body4,
        fontWeight: '700',
    },
    totalValue: {
        ...FONTS.h4,
        fontWeight: '800',
    },
    addressWrapper: {
        marginTop: 10,
    },
    addressLabel: {
        ...FONTS.body5,
        fontWeight: '600',
        marginBottom: 2,
    },
    addressText: {
        ...FONTS.body5,
        lineHeight: 18,
    },
    btnWrapper: {
        marginTop: 4,
    }
});

export default Orderdetailcart;