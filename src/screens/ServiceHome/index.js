import React, { useEffect, useState, useCallback } from 'react'
import { View, Text, Dimensions, TouchableOpacity, ScrollView, Image, RefreshControl, useColorScheme } from 'react-native'
import { COLORS, SIZES, icons, images, Theme, FONTS } from '../../constants'
import styles from './styles'
import Ordercart from '../../component/Carts/Ordercart'
import { useSelector, useDispatch } from 'react-redux'
import { fetchBookingsThunk, fetchVendorBookingStatsThunk } from '../../redux/homelyx/slices/bookings/bookingSlice'
import { fetchWalletThunk } from '../../redux/homelyx/slices/wallet/walletSlice'
import ModalLoading from '../../component/ModalLoading'
import { getPartnerProfileThunk } from '../../redux/homelyx/slices/auth/authSlice'
import { fetchPartnerRatingThunk } from '../../redux/homelyx/slices/rating/ratingSlice'
import { RNToasty } from 'react-native-toasty'
import LinearGradient from 'react-native-linear-gradient'
import Ionicons from 'react-native-vector-icons/Ionicons'
import AppStatusBar from '../../component/AppStatusBar'
import DashboardHeader from '../../component/DashboardHeader'
import { useTheme } from '../../utils/useTheme'

const ServiceHome = ({ navigation }) => {
    const dispatch = useDispatch()
    const { isDark, themeMode } = useTheme();

    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile || state.auth?.getPartnerProfile);
    const {
        vendorBookingStats,
        upcomingBookings,
    } = useSelector(state => state.homelyx_bookings);
    const walletData = useSelector(state => state.homelyx_wallet?.walletData);
    const partnerRating = useSelector(state => state.homelyx_rating);

    const [scrollRefresh, setScrollRefresh] = useState(false)

    const fetchAllBookings = useCallback(async () => {
        const pid = partnerProfile?._id || partnerProfile?.id;
        // console.log("📡 [ServiceHome] Fetching for Partner ID:", pid);

        if (!pid) {
            // console.log("⚠️ [ServiceHome] No Partner ID found, skipping stats fetch");
            return;
        }

        // Fetch real-time dashboard stats (Live job counts & percentages)
        dispatch(fetchVendorBookingStatsThunk(pid));

        // Background sync individual lists for deep screens
        dispatch(fetchBookingsThunk({ status: 'PENDING', page: 1 }));
        dispatch(fetchBookingsThunk({ status: 'ACCEPTED', page: 1 }));
        dispatch(fetchBookingsThunk({ status: 'COMPLETED', page: 1 }));
        dispatch(fetchBookingsThunk({ status: '', page: 1 })); // History

        // Fetch wallet stats
        dispatch(fetchWalletThunk());

        // Fetch partner ratings (Service type)
        dispatch(fetchPartnerRatingThunk({ type: 'service', partnerId: pid }));
    }, [dispatch, partnerProfile?._id, partnerProfile?.id]);

    useEffect(() => {
        // console.log("🔄 [ServiceHome] Profile Refreshed:", partnerProfile?._id || partnerProfile?.id);
        if (!partnerProfile) {
            dispatch(getPartnerProfileThunk());
        } else {
            fetchAllBookings();
        }
    }, [partnerProfile?._id, partnerProfile?.id, fetchAllBookings]);

    const onRefresh = useCallback(async () => {
        setScrollRefresh(true);
        const pid = partnerProfile?._id || partnerProfile?.id;
        if (pid) {
            await fetchAllBookings();
        } else {
            await dispatch(getPartnerProfileThunk());
        }
        setTimeout(() => setScrollRefresh(false), 500);
    }, [partnerProfile?._id, partnerProfile?.id, fetchAllBookings, dispatch]);


    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppStatusBar translucent={true} backgroundColor="transparent" />

            {/* 👑 Sticky Slim & Sleek Elite 3.0 Header */}
            <DashboardHeader customColors={isDark ? ['#1e40af', '#1e3a8a'] : ['#2563EB', '#3B82F6']} />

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
                {/* 📊 Refined Hero Stats Grid (Elite Tiles) */}
                <View style={[styles.performanceRowElite, { marginBottom: 15 }]}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={[styles.statTileElite, { backgroundColor: isDark ? '#1e293b' : '#FFF' }]}
                        onPress={() => navigation.navigate('Wallet')}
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

                {/* 🚀 Restore Premium Ongoing Service Banner */}
                <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('OngoingService')}>
                    <View style={[styles.ongoingServiceBanner, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : '#F8FAFC' }]}>
                        <View style={styles.ongoingInfo}>
                            <View style={styles.ongoingBadge}>
                                <View style={[styles.activeBadge, { backgroundColor: '#3b82f6', width: 8, height: 8, borderRadius: 4, marginRight: 6 }]} />
                                <Text style={styles.ongoingBadgeText}>Active Now</Text>
                            </View>
                            <Text style={[styles.ongoingTitle, { color: themeMode.textPrimary }]} numberOfLines={1} adjustsFontSizeToFit={true}>Ongoing Services</Text>
                            <Text style={[styles.ongoingSubTitle, { color: themeMode.textSecondary }]} numberOfLines={2} adjustsFontSizeToFit={true}>Manage your current live jobs</Text>
                        </View>
                        <View style={styles.ongoingIconBox}>
                            <Image source={images.activeorder} style={styles.activeImageLarge} />
                        </View>
                    </View>
                </TouchableOpacity>

                {/* 🍱 Soft Elite 3.0 Catalog Shortcut */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.catalog_shortcut_container}
                    onPress={() => navigation.navigate('MyServices')}
                >
                    <LinearGradient
                        colors={isDark ? ['#1e3a8a', '#1e40af'] : ['#3b82f6', '#2563eb']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.catalog_shortcut}
                    >
                        <View style={styles.shortcut_content}>
                            <View style={styles.shortcut_icon_box}>
                                <Ionicons name="construct" size={24} color="#FFFFFF" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.shortcut_text} numberOfLines={1} adjustsFontSizeToFit={true}>Service Manager</Text>
                                <Text style={styles.shortcut_subtext} numberOfLines={1} adjustsFontSizeToFit={true}>Inventory, pricing & catalogs</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward-circle" size={26} color="rgba(255,255,255,0.8)" />
                    </LinearGradient>
                </TouchableOpacity>

                <View style={[styles.sectionHeader, { marginTop: 5 }]}>
                    <Text style={[styles.sectionTitle, { color: themeMode.textPrimary, fontSize: 20, fontFamily: FONTS.black }]}>Job Overview</Text>
                </View>

                {/* 🍱 New Elite Service Overview Tiles (Harmonized with Vendor) */}
                <View style={styles.flatinnerbox}>
                    <Ordercart
                        title={'Pending'}
                        count={vendorBookingStats?.pending?.count || 0}
                        value={vendorBookingStats?.pending?.percentage || 0}
                        bgc={{
                            backgroundColor: isDark ? '#1e293b' : '#fef2f2',
                            borderColor: '#ef4444'
                        }}
                        onPress={() => navigation.navigate('PendingService')}
                    />

                    <Ordercart
                        title={'Ongoing'}
                        count={vendorBookingStats?.accepted?.count || 0}
                        value={vendorBookingStats?.accepted?.percentage || 0}
                        bgc={{
                            backgroundColor: isDark ? '#1e293b' : '#eff6ff',
                            borderColor: '#3b82f6'
                        }}
                        onPress={() => navigation.navigate('OngoingService')}
                    />

                    <Ordercart
                        title={'Completed'}
                        count={vendorBookingStats?.completed?.count || 0}
                        value={vendorBookingStats?.completed?.percentage || 0}
                        bgc={{
                            backgroundColor: isDark ? '#1e293b' : '#f0fdf4',
                            borderColor: '#22c55e'
                        }}
                        onPress={() => navigation.navigate('CompletedService')}
                    />

                    <Ordercart
                        title={'All Jobs'}
                        count={vendorBookingStats?.allOrders?.count || 0}
                        value={vendorBookingStats?.allOrders?.percentage || 100}
                        bgc={{
                            backgroundColor: isDark ? '#1e293b' : '#f8fafc',
                            borderColor: '#64748b'
                        }}
                        onPress={() => navigation.navigate('HistoryService')}
                    />
                </View>

                {/* Upcoming Bookings Section */}
                {upcomingBookings?.length > 0 && (
                    <View style={styles.bookingSection}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={[styles.bookingSectionTitle, { color: themeMode.textPrimary }]}>Upcoming Bookings</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#eff6ff', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
                                <Ionicons name="calendar" size={12} color="#3b82f6" />
                                <Text style={{ color: '#3b82f6', fontSize: 11, marginLeft: 4, fontWeight: '700' }}>
                                    {upcomingBookings.length} Scheduled
                                </Text>
                            </View>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.bookingList}
                        >
                            {upcomingBookings.map((item, index) => {
                                const serviceIcon = item.subCategoryId?.icon
                                    ? `https://satyakabir-bucket.sgp1.digitaloceanspaces.com/${item.subCategoryId.icon}`
                                    : null;
                                const serviceName = item.subCategoryId?.name || 'Service Job';
                                const serviceDate = item.serviceDate
                                    ? new Date(item.serviceDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                                    : 'Date TBD';
                                const timeSlot = item.serviceTimeSlot || '';
                                const amount = item.finalPayableAmount || 0;
                                const address = item.serviceLocation?.address || '';
                                const isPaid = item.paymentStatus === 'PAID';

                                return (
                                    <TouchableOpacity
                                        key={item._id || index}
                                        activeOpacity={0.88}
                                        style={[styles.bookingCard, { backgroundColor: isDark ? '#1e293b' : '#FFFFFF' }]}
                                        onPress={() => navigation.navigate('ServiceBookingDetails', { bookingId: item._id })}
                                    >
                                        {/* 🔵 Top Accent Bar */}
                                        <View style={[styles.bookingCardAccent, { backgroundColor: isPaid ? '#3b82f6' : '#f59e0b' }]} />

                                        <View style={styles.bookingCardBody}>
                                            {/* Top Row — Icon + Name/Meta */}
                                            <View style={styles.bookingCardRow}>
                                                {/* Service Icon */}
                                                <View style={styles.bookingImageContainer}>
                                                    <Image
                                                        source={serviceIcon ? { uri: serviceIcon } : images.logoEasy}
                                                        style={styles.bookingImage}
                                                        resizeMode="cover"
                                                    />
                                                </View>

                                                {/* Info */}
                                                <View style={styles.bookingCardInfo}>
                                                    <Text style={[styles.bookingName, { color: themeMode.textPrimary }]} numberOfLines={2}>
                                                        {serviceName}
                                                    </Text>

                                                    {/* Date */}
                                                    <View style={styles.bookingMetaRow}>
                                                        <Ionicons name="calendar-outline" size={12} color="#3b82f6" />
                                                        <Text style={styles.bookingTime} numberOfLines={1}>{serviceDate}</Text>
                                                    </View>

                                                    {/* Time Slot */}
                                                    {timeSlot ? (
                                                        <View style={styles.bookingMetaRow}>
                                                            <Ionicons name="time-outline" size={12} color="#10b981" />
                                                            <Text style={styles.bookingTime} numberOfLines={1}>{timeSlot}</Text>
                                                        </View>
                                                    ) : null}
                                                </View>
                                            </View>

                                            {/* Address */}
                                            {address ? (
                                                <View style={[styles.bookingMetaRow, { marginTop: 10 }]}>
                                                    <Ionicons name="location-outline" size={12} color="#ef4444" />
                                                    <Text style={[styles.bookingTime, { lineHeight: 16 }]} numberOfLines={2}>{address}</Text>
                                                </View>
                                            ) : null}

                                            {/* Divider */}
                                            <View style={styles.bookingDivider} />

                                            {/* Footer — Amount + Badge */}
                                            <View style={styles.bookingCardFooter}>
                                                <Text style={[styles.bookingAmount, { color: themeMode.textPrimary }]}>₹{amount}</Text>
                                                <View style={[styles.bookingBadge, {
                                                    backgroundColor: isPaid ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)'
                                                }]}>
                                                    <Text style={[styles.bookingBadgeText, { color: isPaid ? '#10b981' : '#f59e0b' }]}>
                                                        {isPaid ? '✓ Paid' : 'Pending'}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>
                )}
                <View style={{ height: 120 }} />
            </ScrollView>
        </View>
    )
}

export default ServiceHome;
