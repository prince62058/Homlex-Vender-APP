import React, { useEffect, useState, useCallback } from 'react';
import { View, useColorScheme, ActivityIndicator, InteractionManager } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Theme, COLORS } from '../../../constants';
import ServiceOrderCard from '../../../component/Carts/ServiceOrderCard';
import SharedOrderList from '../../../component/SharedOrderList';
import { fetchBookingsThunk } from '../../../redux/homelyx/slices/bookings/bookingSlice';
import AppHeader from '../../../component/AppHeader';

const CompletedService = ({ navigation }) => {
    const dispatch = useDispatch();
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const { completedBookings, status, completedPage, completedTotalPages } = useSelector(state => state.homelyx_bookings);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    const loadData = useCallback((page = 1) => {
        dispatch(fetchBookingsThunk({ status: 'COMPLETED', page }));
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
        await dispatch(fetchBookingsThunk({ status: 'COMPLETED', page: 1 }));
        setIsRefreshing(false);
    };

    const handleLoadMore = () => {
        if (completedPage < completedTotalPages && status !== 'loading') {
            loadData(completedPage + 1);
        }
    };

    const renderOrder = ({ item }) => {
        return (
            <ServiceOrderCard
                item={item}
                type="completed"
                onPress={() => navigation.navigate("ServiceBookingDetails", { bookingId: item._id })}
            />
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: themeMode.background }}>
            <AppHeader title="Completed Services" />

            {isTransitionFinished ? (
                <SharedOrderList
                    data={completedBookings}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={status === 'loading' && completedPage > 1}
                    isInitialLoading={status === 'loading' && completedPage === 1}
                    noDataText="NO COMPLETED SERVICES"
                    themeMode={themeMode}
                />
            ) : (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            )}
        </View>
    );
};

export default CompletedService;


