import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { COLORS, FONTS } from '../../constants';
import styles from './styles';
import Orderdetailcart from '../../component/Carts/Orderdetailcart';
import { http2 } from '../../services/api';
import { formattedDateTime } from '../../services/date';
import { fetchOrderDetailThunk, acceptOrderThunk, resetOrderStatus } from '../../redux/homelyx/slices/orders/orderSlice';
import AppHeader from '../../component/AppHeader';
import { useTheme } from '../../utils/useTheme';
import Cartbtn from '../../component/Cartbtn';
import { RNToasty } from 'react-native-toasty';

const OrderDetails = ({ navigation, route }) => {
    const dispatch = useDispatch();
    const orderIdFromParams = route?.params?.data?._id;
    const { themeMode, isDark } = useTheme();

    const { currentOrder, status } = useSelector(state => state.homlyx_orders || state.homelyx_orders);
    const [isAccepting, setIsAccepting] = useState(false);

    useEffect(() => {
        if (orderIdFromParams) {
            dispatch(fetchOrderDetailThunk(orderIdFromParams));
        }
    }, [dispatch, orderIdFromParams]);

    const handleAcceptOrder = async () => {
        if (!currentOrder?._id) return;

        setIsAccepting(true);
        const resultAction = await dispatch(acceptOrderThunk(currentOrder._id));
        setIsAccepting(false);

        if (acceptOrderThunk.fulfilled.match(resultAction)) {
            RNToasty.Success({ title: 'Order Accepted Successfully!' });
            // Refresh detail to show updated status or navigate back
            dispatch(fetchOrderDetailThunk(currentOrder._id));
        } else {
            RNToasty.Error({ title: resultAction.payload || 'Failed to accept order' });
        }
    };

    const renderFooter = useCallback(() => {
        if (!currentOrder) return null;

        return (
            <View>
                <View style={[styles.pricedetailbox, { backgroundColor: themeMode.card }]}>
                    <Text style={[styles.pricedetailtext, { color: themeMode.textPrimary }]}>Order Summary</Text>

                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Date & Time :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>
                            {formattedDateTime(currentOrder?.createdAt)}
                        </Text>
                    </View>

                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Net Amount :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>₹ {currentOrder?.netAmount}</Text>
                    </View>

                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Discount :</Text>
                        <Text style={[styles.textdetail, { color: COLORS.success }]}>- ₹ {currentOrder?.totalOfferDiscount || "0"}</Text>
                    </View>

                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Tax :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>₹ {currentOrder?.taxAmount || "0"}</Text>
                    </View>

                    <View style={[styles.line, { borderBottomColor: themeMode.border, marginVertical: 12 }]} />

                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textPrimary, fontFamily: FONTS.bold, fontSize: 16 }]}>Total Amount :</Text>
                        <Text style={[styles.textdetail, { color: COLORS.primary, fontFamily: FONTS.bold, fontSize: 18 }]}>₹ {currentOrder?.orderTotal}</Text>
                    </View>

                    <View style={[styles.line, { borderBottomColor: themeMode.border, marginVertical: 12 }]} />

                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Address :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>
                            {`${currentOrder?.address?.address}, ${currentOrder?.address?.landmark}, ${currentOrder?.address?.city}, ${currentOrder?.address?.pinCode}`}
                        </Text>
                    </View>
                </View>

                {/* ✅ Accept Order Action Button (Visible only for Pending orders) */}
                {currentOrder?.status === 'PENDING' && (
                    <View style={{ paddingVertical: 10 }}>
                        <Cartbtn
                            text="Accept Order"
                            btnstyle={{ borderRadius: 12, marginHorizontal: 0 }}
                            onPress={handleAcceptOrder}
                            loadingIndicator={isAccepting}
                        />
                    </View>
                )}
            </View>
        );
    }, [currentOrder, themeMode, isAccepting]);

    if (status === 'loading' && !currentOrder) {
        return (
            <View style={[styles.maincontainer, { backgroundColor: themeMode.background, justifyContent: 'center' }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Order Details" />
            <FlatList
                data={currentOrder?.product}
                contentContainerStyle={styles.innercontainer}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => item?._id?.toString() || index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.flatinnerbox}>
                        <Orderdetailcart
                            orderid={`Order id: ${currentOrder?._id}`}
                            productImage={{ uri: http2 + item?.productId?.thumnail }}
                            title={item?.productId?.title}
                            quantity={item?.quantity}
                            price={item?.price}
                            time={formattedDateTime(currentOrder?.createdAt)}
                            amount={currentOrder?.netAmount}
                            margin={currentOrder?.totalOfferDiscount || "0"}
                            status={currentOrder?.status}
                            tax={currentOrder?.taxAmount || "0"}
                            total={currentOrder?.orderTotal}
                            phone={currentOrder?.mobile || currentOrder?.address?.mobile || "9876543210"}
                            dateContent={false}
                        />
                    </View>
                )}
                ListFooterComponent={renderFooter}
                ListEmptyComponent={(status === 'succeeded' || status === 'idle') && (
                    <Text style={{ textAlign: 'center', marginTop: 20, color: themeMode.textSecondary }}>No products found in this order.</Text>
                )}
            />
        </View>
    );
};

export default OrderDetails;
