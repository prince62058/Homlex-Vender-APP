import React, { useEffect, useState, useCallback } from 'react';
import { View, useColorScheme, ActivityIndicator, InteractionManager, Text } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Theme, COLORS } from '../../../constants';
import ServiceOrderCard from '../../../component/Carts/ServiceOrderCard';
import SharedOrderList from '../../../component/SharedOrderList';
import { fetchBookingsThunk, respondToServiceBookingThunk } from '../../../redux/homelyx/slices/bookings/bookingSlice';
import AppHeader from '../../../component/AppHeader';
import BookingActionModal from '../../../component/BookingActionModal';
import StatusModal from '../../../component/StatusModal';

const HistoryService = ({ navigation }) => {
    const dispatch = useDispatch();
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const { historyBookings, status, historyPage, historyTotalPages } = useSelector(state => state.homelyx_bookings);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    // Action Modal State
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
        dispatch(fetchBookingsThunk({ status: '', page }));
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
        await dispatch(fetchBookingsThunk({ status: '', page: 1 }));
        setIsRefreshing(false);
    };

    const handleLoadMore = () => {
        if (historyPage < historyTotalPages && status !== 'loading') {
            loadData(historyPage + 1);
        }
    };

    const handleActionSubmit = async (bookingId, action, reason) => {
        setIsSubmitting(true);
        try {
            await dispatch(respondToServiceBookingThunk({ bookingId, action, reason })).unwrap();
            setModalVisible(false);

            setStatusModal({
                visible: true,
                type: 'success',
                title: 'Action Successful!',
                message: `The booking has been ${action.toLowerCase()}ed successfully.`
            });
            // Refresh list
            loadData(1);
        } catch (error) {
            // console.log("Action failed", error);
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
        const status = item?.partnerBookingStatus;
        const isPending = status === 'PENDING';
        const isOngoing = status === 'ACCEPTED';

        let cardType = 'history';
        if (isPending) cardType = 'pending';
        else if (isOngoing) cardType = 'ongoing';

        return (
            <ServiceOrderCard
                item={item}
                type={cardType}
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
                onComplete={() => {
                    setSelectedBooking(item._id);
                    setModalType('COMPLETE');
                    setModalVisible(true);
                }}
                onPress={() => navigation.navigate("ServiceBookingDetails", { bookingId: item._id })}
            />
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: themeMode.background }}>
            <AppHeader title="Service History" />

            {isTransitionFinished ? (
                <SharedOrderList
                    data={historyBookings}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={status === 'loading' && historyPage > 1}
                    isInitialLoading={status === 'loading' && historyPage === 1}
                    noDataText="NO HISTORY RECORDED"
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

export default HistoryService;
