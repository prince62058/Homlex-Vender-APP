import React, { useEffect, useState, useCallback } from 'react';
import { View, useColorScheme, ActivityIndicator, Text, InteractionManager } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Theme, COLORS } from '../../../constants';
import ServiceOrderCard from '../../../component/Carts/ServiceOrderCard';
import SharedOrderList from '../../../component/SharedOrderList';
import { fetchBookingsThunk, respondToServiceBookingThunk } from '../../../redux/homelyx/slices/bookings/bookingSlice';
import AppHeader from '../../../component/AppHeader';
import BookingActionModal from '../../../component/BookingActionModal';
import StatusModal from '../../../component/StatusModal';

const PendingService = ({ navigation }) => {
    const dispatch = useDispatch();
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const { pendingBookings, status, pendingPage, pendingTotalPages } = useSelector(state => state.homelyx_bookings);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    // Modal State
    const [modalVisible, setModalVisible] = useState(false);
    const [modalType, setModalType] = useState('ACCEPT');
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Status Modal State
    const [statusModal, setStatusModal] = useState({
        visible: false,
        type: 'success',
        title: '',
        message: ''
    });

    const loadData = useCallback((page = 1) => {
        dispatch(fetchBookingsThunk({ status: 'PENDING', page }));
    }, [dispatch]);

    useEffect(() => {
        loadData(1);
        const task = InteractionManager.runAfterInteractions(() => {
            setIsTransitionFinished(true); // Show list after animation
        });
        return () => task.cancel();
    }, [loadData]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await dispatch(fetchBookingsThunk({ status: 'PENDING', page: 1 }));
        setIsRefreshing(false);
    };

    const handleLoadMore = () => {
        if (pendingPage < pendingTotalPages && status !== 'loading') {
            loadData(pendingPage + 1);
        }
    };

    const handleActionSubmit = async (bookingId, action, reason) => {
        setIsSubmitting(true);
        // console.log(`🚀 [PendingService] Submitting ${action} for Booking:`, bookingId);
        try {
            await dispatch(respondToServiceBookingThunk({ bookingId, action, reason })).unwrap();
            setModalVisible(false);

            setStatusModal({
                visible: true,
                type: 'success',
                title: 'Action Successful!',
                message: `The booking has been ${action.toLowerCase()}ed successfully.`
            });
        } catch (error) {
            console.log("❌ [PendingService] Action failed:", error);
            setStatusModal({
                visible: true,
                type: 'error',
                title: 'Request Failed',
                message: error || 'Something went wrong while processing the request.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderOrder = ({ item }) => {
        return (
            <ServiceOrderCard
                item={item}
                loading={isSubmitting && selectedBooking === item._id}
                onAccept={() => {
                    setSelectedBooking(item._id);
                    setModalType('ACCEPT');
                    setModalVisible(true);
                }}
                onReject={() => {
                    setSelectedBooking(item._id);
                    setModalType('REJECT');
                    setModalVisible(true);
                }}
                onPress={() => navigation.navigate("ServiceBookingDetails", { bookingId: item._id })}
            />
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: themeMode.background }}>
            <AppHeader title="Pending Services" />

            {status === 'failed' ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: 'red', textAlign: 'center' }}>Failed to load data. Please check connection.</Text>
                </View>
            ) : isTransitionFinished ? (
                <SharedOrderList
                    data={pendingBookings}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={status === 'loading' && pendingPage > 1}
                    isInitialLoading={status === 'loading' && pendingPage === 1}
                    noDataText="NO PENDING SERVICES"
                    themeMode={themeMode}
                />
            ) : (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            )}

            <BookingActionModal
                isVisible={modalVisible}
                type={modalType}
                bookingId={selectedBooking}
                onClose={() => setModalVisible(false)}
                onSubmit={handleActionSubmit}
                isLoading={isSubmitting}
            />

            <StatusModal
                isVisible={statusModal.visible}
                type={statusModal.type}
                title={statusModal.title}
                message={statusModal.message}
                onClose={() => setStatusModal(prev => ({ ...prev, visible: false }))}
            />
        </View>
    );
};

export default PendingService;
