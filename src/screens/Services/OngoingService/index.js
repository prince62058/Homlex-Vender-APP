import React, { useEffect, useState, useCallback } from 'react';
import { View, useColorScheme, ActivityIndicator, InteractionManager } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Theme, COLORS } from '../../../constants';
import ServiceOrderCard from '../../../component/Carts/ServiceOrderCard';
import SharedOrderList from '../../../component/SharedOrderList';
import { fetchBookingsThunk, respondToServiceBookingThunk } from '../../../redux/homelyx/slices/bookings/bookingSlice';
import AppHeader from '../../../component/AppHeader';
import BookingActionModal from '../../../component/BookingActionModal';
import StatusModal from '../../../component/StatusModal';

const OngoingService = ({ navigation }) => {
    const dispatch = useDispatch();
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const { ongoingBookings, status, ongoingPage, ongoingTotalPages } = useSelector(state => state.homelyx_bookings);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    // Modal State
    const [modalVisible, setModalVisible] = useState(false);
    const [modalType, setModalType] = useState('COMPLETE');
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
        dispatch(fetchBookingsThunk({ status: 'ACCEPTED', page }));
    }, [dispatch]);

    useEffect(() => {
        loadData(1);
        const task = InteractionManager.runAfterInteractions(() => {
            setIsTransitionFinished(true);
        });
        return () => task.cancel();
    }, [loadData]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await dispatch(fetchBookingsThunk({ status: 'ACCEPTED', page: 1 }));
        setIsRefreshing(false);
    };

    const handleLoadMore = () => {
        if (ongoingPage < ongoingTotalPages && status !== 'loading') {
            loadData(ongoingPage + 1);
        }
    };

    const handleActionSubmit = async (bookingId, action, reason) => {
        setIsSubmitting(true);
        // console.log(`🚀 [OngoingService] Submitting ${action} for Booking:`, bookingId);
        try {
            await dispatch(respondToServiceBookingThunk({ bookingId, action, reason })).unwrap();
            setModalVisible(false);

            setStatusModal({
                visible: true,
                type: 'success',
                title: 'Action Successful!',
                message: `The booking has been marked as ${action.toLowerCase()}ed.`
            });
        } catch (error) {
            console.log("❌ [OngoingService] Action failed:", error);
            setStatusModal({
                visible: true,
                type: 'error',
                title: 'Operation Failed',
                message: error || "Action failed. Please try again."
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderOrder = ({ item }) => {
        return (
            <ServiceOrderCard
                item={item}
                type="ongoing"
                onComplete={() => {
                    setSelectedBooking(item._id);
                    setModalType('COMPLETE');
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
            <AppHeader title="Ongoing Services" />

            {isTransitionFinished ? (
                <SharedOrderList
                    data={ongoingBookings}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={status === 'loading' && ongoingPage > 1}
                    isInitialLoading={status === 'loading' && ongoingPage === 1}
                    noDataText="NO ONGOING SERVICES"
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

export default OngoingService;
