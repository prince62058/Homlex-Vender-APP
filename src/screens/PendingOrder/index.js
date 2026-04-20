import React, { useEffect, useCallback, useState } from 'react';
import { View, StyleSheet, InteractionManager, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { images, COLORS } from '../../constants';
import Orderdetailcart from '../../component/Carts/Orderdetailcart';
import SharedOrderList from '../../component/SharedOrderList';
import { formattedDateTime } from '../../services/date';
import { http2 } from '../../services/api';
import { fetchOrdersThunk, acceptOrderThunk } from '../../redux/homelyx/slices/orders/orderSlice';
import AppHeader from '../../component/AppHeader';
import { useTheme } from '../../utils/useTheme';
import StatusModal from '../../component/StatusModal';

const PendingOrder = ({ navigation }) => {
    const dispatch = useDispatch();
    const { themeMode } = useTheme();

    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    // Optimized Granular Selectors
    const pendingOrders = useSelector(state => state.homelyx_orders?.pendingOrders || []);
    const pendingTotalPages = useSelector(state => state.homelyx_orders?.pendingTotalPages || 1);
    const pendingPage = useSelector(state => state.homelyx_orders?.pendingPage || 1);
    const status = useSelector(state => state.homelyx_orders?.status || 'idle');
    const isFetchingMore = useSelector(state => state.homelyx_orders?.isFetchingMore || false);
    console.log("pendingOrders", pendingOrders?.[0]);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [loadingOrderId, setLoadingOrderId] = useState(null);

    // Status Modal State
    const [statusModal, setStatusModal] = useState({
        visible: false,
        type: 'success',
        title: '',
        message: ''
    });

    const loadOrders = useCallback((page = 1) => {
        dispatch(fetchOrdersThunk({ type: "PENDING", page }));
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
        await dispatch(fetchOrdersThunk({ type: "PENDING", page: 1 }));
        setIsRefreshing(false);
    }, [dispatch]);

    const handleLoadMore = useCallback(() => {
        if (pendingPage < pendingTotalPages && !isFetchingMore) {
            loadOrders(pendingPage + 1);
        }
    }, [pendingPage, pendingTotalPages, isFetchingMore, loadOrders]);

    const handleAcceptOrder = useCallback(async (orderId) => {
        setLoadingOrderId(orderId);
        const result = await dispatch(acceptOrderThunk(orderId));
        setLoadingOrderId(null);
        if (acceptOrderThunk.fulfilled.match(result)) {
            setStatusModal({
                visible: true,
                type: 'success',
                title: 'Order Accepted!',
                message: 'This order has been moved to your active orders list.'
            });
        } else {
            setStatusModal({
                visible: true,
                type: 'error',
                title: 'Process Failed',
                message: result.payload || 'Something went wrong while accepting the order.'
            });
        }
    }, [dispatch, acceptOrderThunk]);

    const renderOrder = useCallback(({ item }) => {
        const product = item?.product?.[0];
        const productImage = product?.productId?.thumnail
            ? { uri: http2 + product?.productId?.thumnail }
            : images.profilepic;

        return (
            <Orderdetailcart
                orderid={`Order id: ${item?._id}`}
                time={formattedDateTime(item?.createdAt)}
                title={product?.productId?.title || "Product Ordered"}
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
                text="ACCEPT"
                onPress={() => handleAcceptOrder(item?._id)}
                loadingIndicator={loadingOrderId === item?._id}
            />
        );
    }, [navigation]);

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Pending Orders" />

            {/* Optimized: Show a light loader during transition instead of a blank screen */}
            {isTransitionFinished ? (
                <SharedOrderList
                    data={pendingOrders}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={isFetchingMore}
                    isInitialLoading={status === 'loading'}
                    noDataText="NO PENDING ORDER AVAILABLE"
                    themeMode={themeMode}
                />
            ) : (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            )}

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

export default PendingOrder;

const styles = StyleSheet.create({
    maincontainer: { flex: 1 },
});