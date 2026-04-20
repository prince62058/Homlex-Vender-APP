import React, { useEffect, useCallback, useState } from 'react';
import { View, StyleSheet, InteractionManager, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { images, COLORS } from '../../constants';
import Orderdetailcart from '../../component/Carts/Orderdetailcart';
import SharedOrderList from '../../component/SharedOrderList';
import { formattedDateTime } from '../../services/date';
import { http2 } from '../../services/api';
import { fetchOrdersThunk } from '../../redux/homelyx/slices/orders/orderSlice';
import AppHeader from '../../component/AppHeader';
import { useTheme } from '../../utils/useTheme';

const CompleteOrder = ({ navigation }) => {
    const dispatch = useDispatch();
    const { themeMode } = useTheme();

    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    // Optimized Granular Selectors
    const completedOrders = useSelector(state => state.homelyx_orders?.completedOrders || []);
    const completedTotalPages = useSelector(state => state.homelyx_orders?.completedTotalPages || 1);
    const completedPage = useSelector(state => state.homelyx_orders?.completedPage || 1);
    const status = useSelector(state => state.homelyx_orders?.status || 'idle');
    const isFetchingMore = useSelector(state => state.homelyx_orders?.isFetchingMore || false);

    const [isRefreshing, setIsRefreshing] = useState(false);

    const loadOrders = useCallback((page = 1) => {
        dispatch(fetchOrdersThunk({ type: "COMPLETED", page }));
    }, [dispatch]);

    // Optimized: Fetch data immediately but delay heavy UI render
    useEffect(() => {
        loadOrders(1); // Start API call immediately on mount
        const task = InteractionManager.runAfterInteractions(() => {
            setIsTransitionFinished(true); // Only show list after animation
        });
        return () => task.cancel();
    }, [loadOrders]);

    const handleRefresh = useCallback(async () => {
        setIsRefreshing(true);
        await dispatch(fetchOrdersThunk({ type: "COMPLETED", page: 1 }));
        setIsRefreshing(false);
    }, [dispatch]);

    const handleLoadMore = useCallback(() => {
        if (completedPage < completedTotalPages && !isFetchingMore) {
            loadOrders(completedPage + 1);
        }
    }, [completedPage, completedTotalPages, isFetchingMore, loadOrders]);

    const renderOrder = useCallback(({ item }) => {
        const product = item?.product?.[0];
        const productImage = product?.productId?.thumnail
            ? { uri: http2 + product?.productId?.thumnail }
            : images.profilepic;

        return (
            <Orderdetailcart
                orderid={`Order id: ${item?._id}`}
                time={formattedDateTime(item?.createdAt)}
                title={product?.productId?.title || item?.orderId || "Product Completed"}
                price={product?.price || "0"}
                amount={item?.netAmount || "0"}
                margin={item?.totalOfferDiscount || "0"}
                quantity={product?.quantity || "1"}
                status={item?.status}
                tax={item?.taxAmount || "0"}
                total={item?.orderTotal || "0"}
                phone={item?.mobile || item?.customerId?.phoneNumber || "9876543210"}
                productImage={productImage}
                dateContent={true}
                address={`${item?.address?.address}, ${item?.address?.landmark}, ${item?.address?.city}, ${item?.address?.pinCode}`}
                moreServices={Number(item?.product?.length) - 1 >= 1 && (item?.product?.length - 1)}
                morePress={() => navigation.navigate("OrderDetails", { data: item, product: item?.product })}
                cardPress={() => navigation.navigate("OrderDetails", { data: item, product: item?.product })}
            />
        );
    }, [navigation]);

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Completed Orders" />

            {/* Optimized: Show a light loader during transition instead of a blank screen */}
            {isTransitionFinished ? (
                <SharedOrderList
                    data={completedOrders}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={isFetchingMore}
                    isInitialLoading={status === 'loading'}
                    noDataText="NO COMPLETE ORDER AVAILABLE"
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

export default CompleteOrder;

const styles = StyleSheet.create({
    maincontainer: { flex: 1 },
});