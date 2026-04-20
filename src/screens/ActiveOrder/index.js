import React, { useEffect, useCallback, useState } from 'react';
import { View, InteractionManager, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import styles from './styles';
import { images, COLORS } from '../../constants';
import Orderdetailcart from '../../component/Carts/Orderdetailcart';
import OrderActionModal from '../../component/OrderActionModal';
import SharedOrderList from '../../component/SharedOrderList';
import { formattedDateTime } from '../../services/date';
import { http2 } from '../../services/api';
import {
    fetchOrdersThunk,
    acceptOrderThunk,
    verifyWorkingOtpThunk,
    verifyCompleteOtpThunk,
    resendOrderOtpThunk,
    fetchOrderDetailThunk
} from '../../redux/homelyx/slices/orders/orderSlice';
import AppHeader from '../../component/AppHeader';
import { useTheme } from '../../utils/useTheme';

const ActiveOrder = ({ navigation }) => {
    const dispatch = useDispatch();
    const { themeMode } = useTheme();

    const [isTransitionFinished, setIsTransitionFinished] = useState(false);

    // Optimized Granular Selectors
    const activeOrders = useSelector(state => state.homelyx_orders?.activeOrders || []);
    const activeTotalPages = useSelector(state => state.homelyx_orders?.activeTotalPages || 1);
    const activePage = useSelector(state => state.homelyx_orders?.activePage || 1);
    const status = useSelector(state => state.homelyx_orders?.status || 'idle');
    const isFetchingMore = useSelector(state => state.homelyx_orders?.isFetchingMore || false);

    const [isRefreshing, setIsRefreshing] = useState(false);
    const [loadingOrderId, setLoadingOrderId] = useState(null);
    const [isModalVisible, setModalVisible] = useState(false);
    const [modalType, setModalType] = useState('working');
    const [selectedOrderId, setSelectedOrderId] = useState(null);

    const loadOrders = useCallback((page = 1) => {
        dispatch(fetchOrdersThunk({ type: "ACTIVE", page }));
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
        await dispatch(fetchOrdersThunk({ type: "ACTIVE", page: 1 }));
        setIsRefreshing(false);
    }, [dispatch]);

    const handleLoadMore = useCallback(() => {
        if (activePage < activeTotalPages && !isFetchingMore) {
            loadOrders(activePage + 1);
        }
    }, [activePage, activeTotalPages, isFetchingMore, loadOrders]);

    const renderOrder = ({ item }) => {
        const product = item?.product?.[0];
        const productImage = product?.productId?.thumnail
            ? { uri: http2 + product?.productId?.thumnail }
            : images.profilepic;

        const orderStatus = item?.status?.toUpperCase() || "";
        const isWorking = orderStatus === 'WORKING';
        const isPending = orderStatus === 'PENDING';
        const isAccepted = orderStatus === 'ACCEPTED';

        let buttonText = "Working";
        if (isWorking) buttonText = "On the Way";
        else if (isPending) buttonText = "Accept Order";
        else if (isAccepted) buttonText = "Start Working";

        return (
            <Orderdetailcart
                orderid={item?._id}
                time={formattedDateTime(item?.createdAt)}
                title={product?.productId?.title || item?.orderId || "Product Requested"}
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
                cardPress={() => navigation.navigate("OrderDetails", { data: item, product: item?.product })}
            />
        );
    };

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Active Orders" />

            {/* Optimized: Show a light loader during transition instead of a blank screen */}
            {isTransitionFinished ? (
                <SharedOrderList
                    data={activeOrders}
                    renderItem={renderOrder}
                    onRefresh={handleRefresh}
                    refreshing={isRefreshing}
                    onEndReached={handleLoadMore}
                    downloading={isFetchingMore}
                    isInitialLoading={status === 'loading'}
                    noDataText="NO ACTIVE ORDER AVAILABLE"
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

export default ActiveOrder;
