import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { View, Text, Dimensions, TouchableOpacity, ScrollView, Image, RefreshControl, StatusBar } from 'react-native'
import { COLORS, SIZES, icons, images, Theme, FONTS } from '../../constants'
import styles from './styles'
import Ordercart from '../../component/Carts/Ordercart'
import { connect } from 'react-redux'
import { GetAllOrderApi, GetCompletedOrderApi, GetHomeApi, GetPendingOrderApi } from '../../redux/actions/homeAction'
import { fetchVendorStatsThunk } from '../../redux/homelyx/slices/orders/orderSlice'
import { fetchWalletThunk } from '../../redux/homelyx/slices/wallet/walletSlice'
import ModalLoading from '../../component/ModalLoading'
import { GetUserApi } from '../../redux/actions/authActions'
import { RNToasty } from 'react-native-toasty'
import LinearGradient from 'react-native-linear-gradient'
import Ionicons from 'react-native-vector-icons/Ionicons'
import AppStatusBar from '../../component/AppStatusBar'
import DashboardHeader from '../../component/DashboardHeader'
import { useTheme } from '../../utils/useTheme'
import { baseURL, http2, CDN_BASE_URL } from '../../services/api'
import { useIsFocused, useFocusEffect } from '@react-navigation/native'
import { getPartnerProfileThunk } from '../../redux/homelyx/slices/auth/authSlice'
import { fetchPartnerRatingThunk } from '../../redux/homelyx/slices/rating/ratingSlice'

// ✅ STATIC DATA (Moved outside to prevent recreation)
// Remove static STOCK_ALERTS as we now use live data from API


const Home = ({
    navigation, currentLocation, homeCount, userData, partnerProfile,
    vendorStats, lowStockProducts, walletData,
    GetHomeApi, GetUserApi, getPartnerProfileThunk,
    fetchVendorStatsThunk, fetchWalletThunk, fetchPartnerRatingThunk,
    partnerRating
}) => {

    const [loadingIndicator, setLoadingIndicator] = useState(false)
    const [scrollRefresh, setScrollRefresh] = useState(false)
    const { isDark, themeMode } = useTheme();

    // ✅ STATUSBAR RE-OPTIMIZATION
    useFocusEffect(
        useCallback(() => {
            StatusBar.setBackgroundColor('transparent', false);
            StatusBar.setTranslucent(true);
            StatusBar.setBarStyle('light-content', false);
        }, [])
    );

    // Initial Fetch (Optimized)
    useEffect(() => {
        if (!userData) GetUserApi();
        dispatchInitialData();
    }, [userData]);

    const dispatchInitialData = useCallback(() => {
        if (partnerProfile?._id) {
            fetchVendorStatsThunk(partnerProfile._id);
            fetchPartnerRatingThunk({ type: 'ecommerce', partnerId: partnerProfile._id });
        } else {
            getPartnerProfileThunk();
        }
        fetchWalletThunk();
    }, [partnerProfile?._id, fetchVendorStatsThunk, getPartnerProfileThunk, fetchWalletThunk, fetchPartnerRatingThunk]);

    // ✅ SORTED LOW STOCK PRODUCTS (Lowest stock first)
    const sortedLowStock = useMemo(() => {
        if (!lowStockProducts) return [];
        return [...lowStockProducts].sort((a, b) => {
            const minA = a.variants?.length > 0 ? Math.min(...a.variants.map(v => Number(v.stock) || 0)) : (Number(a.stock) || 0);
            const minB = b.variants?.length > 0 ? Math.min(...b.variants.map(v => Number(v.stock) || 0)) : (Number(b.stock) || 0);
            return minA - minB;
        });
    }, [lowStockProducts]);

    // ✅ NARROWED DEPENDENCY EFFECT
    const city = currentLocation?.city || partnerProfile?.city;
    useEffect(() => {
        if (city) {
            GetHomeApi(city);
        }
    }, [GetHomeApi, city]);

    // ✅ REUSABLE HANDLERS (Memoized)
    const onRefresh = useCallback(() => {
        setScrollRefresh(true);
        GetUserApi();
        getPartnerProfileThunk();
        fetchWalletThunk();
        if (partnerProfile?._id) {
            fetchVendorStatsThunk(partnerProfile._id);
            fetchPartnerRatingThunk({ type: 'ecommerce', partnerId: partnerProfile._id });
        }
        // The previous refresh relied on currentLocation?.city which is handled by the effect above
        setTimeout(() => setScrollRefresh(false), 500);
    }, [GetUserApi, getPartnerProfileThunk, partnerProfile?._id, fetchVendorStatsThunk, fetchWalletThunk]);

    const handleOrderPress = useCallback((type) => {
        // Navigation should be allowed regardless of count, as per user request to open the screen anyway.

        switch (type) {
            case 'ORDERED':
                navigation.navigate('PendingOrder');
                break;
            case 'ACCEPTED':
                navigation.navigate('ActiveOrder');
                break;
            case 'COMPLETED':
                navigation.navigate('CompleteOrder');
                break;
            case 'ALLORDER':
                navigation.navigate('AllOrder');
                break;
            default:
                break;
        }
    }, [homeCount, navigation]);

    const navigateTo = useCallback((screen, params = {}) => {
        navigation.navigate(screen, params);
    }, [navigation]);

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppStatusBar translucent={true} backgroundColor="transparent" />

            <DashboardHeader />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.innercontainer}
                refreshControl={
                    <RefreshControl
                        refreshing={scrollRefresh}
                        onRefresh={onRefresh}
                        colors={[COLORS.primary]}
                        tintColor={COLORS.primary}
                    />
                }
            >
                {/* 📊 Earnings & Rating Grid */}
                <View style={styles.performanceRowElite}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={[styles.statTileElite, { backgroundColor: isDark ? '#1e293b' : '#FFF' }]}
                        onPress={() => navigateTo('Wallet')}
                    >
                        <View style={styles.statIconBadge}>
                            <Ionicons name="wallet" size={20} color={isDark ? '#4ade80' : '#16a34a'} />
                        </View>
                        <Text style={styles.statLabelEliteNew} numberOfLines={1}>Total Earnings</Text>
                        <Text
                            style={[styles.statValueEliteNew, { color: themeMode.textPrimary }]}
                            numberOfLines={1}
                            adjustsFontSizeToFit={true}
                        >
                            ₹{walletData?.totalEarning || '0'}
                        </Text>
                        <View style={styles.trendRowElite}>
                            <Ionicons
                                name={walletData?.earningGrowth?.isPositive !== false ? "caret-up" : "caret-down"}
                                size={10}
                                color={walletData?.earningGrowth?.isPositive !== false ? "#16a34a" : "#dc2626"}
                            />
                            <Text
                                style={[styles.trendTextElite, { color: walletData?.earningGrowth?.isPositive !== false ? "#16a34a" : "#dc2626" }]}
                                numberOfLines={1}
                            >
                                {walletData?.earningGrowth?.growthPercentage || '0'}%
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.9} style={[styles.statTileElite, { backgroundColor: isDark ? '#1e293b' : '#FFF' }]}>
                        <View style={[styles.statIconBadge, { backgroundColor: 'rgba(255, 185, 0, 0.1)' }]}>
                            <Ionicons name="star" size={20} color={COLORS.yellow} />
                        </View>
                        <Text style={styles.statLabelEliteNew} numberOfLines={1}>Rating</Text>
                        <Text
                            style={[styles.statValueEliteNew, { color: themeMode.textPrimary }]}
                            numberOfLines={1}
                            adjustsFontSizeToFit={true}
                        >
                            {partnerRating?.averageRating || '0.0'}
                        </Text>
                        <View style={[styles.trendRowElite, { backgroundColor: 'rgba(255, 185, 0, 0.1)' }]}>
                            <Text style={[styles.trendTextElite, { color: '#ca8a04' }]} numberOfLines={1}>
                                {partnerRating?.count || 0} Reviews
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* 🍱 Vendor Manager Shortcut */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.catalog_shortcut_container}
                    onPress={() => navigateTo('MyProducts')}
                >
                    <LinearGradient
                        colors={isDark ? ['#1e3a8a', '#1e40af'] : ['#3b82f6', '#2563eb']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.catalog_shortcut}
                    >
                        <View style={styles.shortcut_content}>
                            <View style={styles.shortcut_icon_box}>
                                <Ionicons name="cube" size={24} color="#FFFFFF" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.shortcut_text} numberOfLines={1} adjustsFontSizeToFit={true}>Vendor Manager</Text>
                                <Text style={styles.shortcut_subtext} numberOfLines={1} adjustsFontSizeToFit={true}>Inventory, pricing & orders</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward-circle" size={26} color="rgba(255,255,255,0.8)" />
                    </LinearGradient>
                </TouchableOpacity>

                {/* Active Order Banner */}
                <TouchableOpacity activeOpacity={0.9} onPress={() => navigateTo('ActiveOrder')}>
                    <View style={[styles.statusboxPremium, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : '#F8FAFC' }]}>
                        <View style={styles.textbox}>
                            <View style={styles.badgeRow}>
                                <View style={styles.activeBadge} />
                                <Text style={styles.activeBadgeText}>Live Tracking</Text>
                            </View>
                            <Text style={[styles.statustitlePremium, { color: themeMode.textPrimary }]} numberOfLines={1} adjustsFontSizeToFit={true}>Active Orders</Text>
                            <Text style={[styles.statusdetailPremium, { color: themeMode.textSecondary }]} numberOfLines={2} adjustsFontSizeToFit={true}>Track and manage your live orders</Text>
                        </View>
                        <View style={styles.activeImageContainer}>
                            <Image source={images.activeorder} style={styles.activeimagePremium} />
                        </View>
                    </View>
                </TouchableOpacity>

                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: themeMode.text }]}>Order Overview</Text>
                </View>

                <View style={styles.flatinnerbox}>
                    <Ordercart
                        title={'Pending'}
                        count={vendorStats?.pending?.count || 0}
                        value={vendorStats?.pending?.percentage || 0}
                        bgc={{ backgroundColor: isDark ? '#1e293b' : '#f0fdf4', borderColor: '#22c55e' }}
                        onPress={() => handleOrderPress('ORDERED')}
                    />

                    <Ordercart
                        title={'Accepted'}
                        count={vendorStats?.accepted?.count || 0}
                        value={vendorStats?.accepted?.percentage || 0}
                        bgc={{ backgroundColor: isDark ? '#1e293b' : '#f5f3ff', borderColor: '#8b5cf6' }}
                        onPress={() => handleOrderPress('ACCEPTED')}
                    />

                    <Ordercart
                        title={'Completed'}
                        count={vendorStats?.completed?.count || 0}
                        value={vendorStats?.completed?.percentage || 0}
                        bgc={{ backgroundColor: isDark ? '#1e293b' : '#f7fee7', borderColor: '#a3e635' }}
                        onPress={() => handleOrderPress('COMPLETED')}
                    />

                    <Ordercart
                        title={'All Orders'}
                        count={vendorStats?.allOrders?.count || 0}
                        value={vendorStats?.allOrders?.percentage || 0}
                        bgc={{ backgroundColor: isDark ? '#1e293b' : '#fff1f2', borderColor: '#fb7185' }}
                        onPress={() => handleOrderPress('ALLORDER')}
                    />
                </View>

                {/* ⚠️ Low Stock Alerts Section - Only visible if there are alerts */}
                {sortedLowStock.length > 0 && (
                    <View style={styles.stockSection}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={[styles.sectionTitle, { color: themeMode.text, marginTop: 0 }]}>Low Stock Alerts</Text>
                            <TouchableOpacity onPress={() => navigateTo('MyProducts')}>
                                <Text style={{ color: COLORS.primary, fontFamily: FONTS.bold, fontSize: 13 }}>See All</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.stockListContainer}
                        >
                            {sortedLowStock.map((item, index) => (
                                <TouchableOpacity
                                    key={item._id || index}
                                    style={[styles.stockCard, { backgroundColor: isDark ? '#1e293b' : '#FFF' }]}
                                    onPress={() => navigateTo('AddEditProduct', { product: item })}
                                >
                                    <View style={styles.stockImageContainer}>
                                        {/* Corrected: Using 'thumnail' and CDN_BASE_URL for absolute image path */}
                                        <Image
                                            source={{ uri: item.thumnail ? (CDN_BASE_URL + item.thumnail) : 'https://cdn-icons-png.flaticon.com/512/1047/1047461.png' }}
                                            style={styles.stockImage}
                                        />
                                        <View style={styles.stockBadge}>
                                            {/* Updated: Showing the variant with the LOWEST stock for accurate alerts */}
                                            <Text style={styles.stockBadgeText}>
                                                {item.variants?.length > 0
                                                    ? Math.min(...item.variants.map(v => v.stock || 0))
                                                    : (item.stock || 0)}
                                            </Text>
                                        </View>
                                    </View>
                                    {/* Corrected: Using 'title' instead of 'name' from API */}
                                    <Text style={[styles.stockName, { color: themeMode.textPrimary }]} numberOfLines={1}>{item.title || "No Title"}</Text>

                                    {/* Added: Variant count display */}
                                    {item.variants?.length > 0 && (
                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: -2, marginBottom: 8 }}>
                                            <Ionicons name="layers-outline" size={10} color={themeMode.textMuted} style={{ marginRight: 4 }} />
                                            <Text style={{ fontSize: 9, fontFamily: FONTS.medium, color: themeMode.textMuted }}>
                                                {item.variants.length} {item.variants.length === 1 ? "Variant" : "Variants"}
                                            </Text>
                                        </View>
                                    )}

                                    <View style={styles.stockAction}>
                                        <Text style={styles.stockActionText}>Edit Stock</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                )}

                <View style={{ height: 120 }} />
            </ScrollView>

            <ModalLoading visible={loadingIndicator} />
        </View>
    );
};

const mapStateToProps = (state) => ({
    currentLocation: state.location?.currentLocation,
    homeCount: state.home?.homeCount,
    userData: state.homelyx_auth?.user,
    partnerProfile: state.homelyx_auth?.partnerProfile,
    vendorStats: state.homelyx_orders?.vendorStats,
    lowStockProducts: state.homelyx_orders?.lowStockProducts,
    walletData: state.homelyx_wallet?.walletData,
    partnerRating: state.homelyx_rating,
})

const mapDispatchToProps = {
    GetHomeApi,
    GetPendingOrderApi,
    GetCompletedOrderApi,
    GetAllOrderApi,
    GetUserApi,
    getPartnerProfileThunk,
    fetchVendorStatsThunk,
    fetchWalletThunk,
    fetchPartnerRatingThunk
}

export default connect(mapStateToProps, mapDispatchToProps)(Home)