import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Linking } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { COLORS, FONTS } from '../../../constants';
import styles from './styles';
import { formattedDateTime } from '../../../services/date';
import AppHeader from '../../../component/AppHeader';
import { useTheme } from '../../../utils/useTheme';
import { fetchServiceBookingDetailThunk, respondToServiceBookingThunk } from '../../../redux/homelyx/slices/bookings/bookingSlice';
import BookingActionModal from '../../../component/BookingActionModal';
import StatusModal from '../../../component/StatusModal';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ServiceBookingDetails = ({ navigation, route }) => {
    const dispatch = useDispatch();
    const { themeMode, isDark } = useTheme();

    const bookingId = route?.params?.bookingId;
    const { currentBooking, currentBookingStatus } = useSelector(state => state.homelyx_bookings);

    // Modal state
    const [modalVisible, setModalVisible] = useState(false);
    const [modalType, setModalType] = useState('ACCEPT');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Status Modal
    const [statusModal, setStatusModal] = useState({ visible: false, type: 'success', title: '', message: '' });

    useEffect(() => {
        if (bookingId) dispatch(fetchServiceBookingDetailThunk(bookingId));
    }, [dispatch, bookingId]);

    const openModal = (type) => {
        setModalType(type);
        setModalVisible(true);
    };

    const handleActionSubmit = async (bId, action, reason) => {
        setIsSubmitting(true);
        try {
            await dispatch(respondToServiceBookingThunk({ bookingId: bId, action, reason })).unwrap();
            setModalVisible(false);
            setStatusModal({
                visible: true,
                type: 'success',
                title: action === 'ACCEPT' ? 'Booking Accepted!' : action === 'COMPLETE' ? 'Service Completed!' : 'Booking Rejected',
                message: action === 'REJECT'
                    ? 'Booking has been rejected and customer has been notified.'
                    : action === 'ACCEPT'
                        ? 'You have accepted this booking. Please be on time!'
                        : 'Service marked as completed successfully.'
            });
            // Refresh detail
            dispatch(fetchServiceBookingDetailThunk(bookingId));
        } catch (error) {
            setStatusModal({
                visible: true,
                type: 'error',
                title: 'Action Failed',
                message: error || 'Something went wrong. Please try again.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (currentBookingStatus === 'loading' && !currentBooking) {
        return (
            <View style={[styles.maincontainer, { backgroundColor: themeMode.background, justifyContent: 'center' }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    if (!currentBooking) return null;

    const {
        serviceLocation, userId, subCategoryId,
        numberOfFloors, pricePerFloor, totalAmount, discountAmount,
        taxAmount, finalPayableAmount, partnerBookingStatus,
        bookingStatus, paymentMethod, paymentStatus,
        serviceDate, serviceTimeSlot, createdAt
    } = currentBooking;

    const isPending = partnerBookingStatus === 'PENDING';
    const isAccepted = partnerBookingStatus === 'ACCEPTED';
    const phoneNumber = userId?.phoneNumber;

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Booking Details" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.innercontainer}>
                {/* Status Badges */}
                <View style={styles.badgeRow}>
                    <View style={[styles.badge, { backgroundColor: isPending ? '#fff7ed' : partnerBookingStatus === 'COMPLETED' ? '#f0fdf4' : '#f0f9ff' }]}>
                        <Text style={[styles.badgeText, { color: isPending ? '#ea580c' : partnerBookingStatus === 'COMPLETED' ? '#16a34a' : '#0284c7' }]}>
                            Partner: {partnerBookingStatus || "PENDING"}
                        </Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: bookingStatus === 'COMPLETED' ? '#f0fdf4' : bookingStatus === 'CANCELLED' ? '#fef2f2' : '#f5f3ff' }]}>
                        <Text style={[styles.badgeText, { color: bookingStatus === 'COMPLETED' ? '#16a34a' : bookingStatus === 'CANCELLED' ? '#dc2626' : '#6d28d9' }]}>
                            Booking: {bookingStatus || "N/A"}
                        </Text>
                    </View>
                </View>

                {/* Service Information */}
                <View style={[styles.pricedetailbox, { backgroundColor: themeMode.card }]}>
                    <Text style={[styles.sectionTitle, { color: themeMode.textPrimary }]}>Service Information</Text>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Service Name :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{subCategoryId?.name}</Text>
                    </View>
                    {subCategoryId?.description && (
                        <View style={styles.textbox}>
                            <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Description :</Text>
                            <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{subCategoryId?.description}</Text>
                        </View>
                    )}
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Requested On :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{formattedDateTime(createdAt)}</Text>
                    </View>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Scheduled For :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>
                            {formattedDateTime(serviceDate)?.split(',')[0]} at {serviceTimeSlot}
                        </Text>
                    </View>
                </View>

                {/* Customer Details */}
                <View style={[styles.pricedetailbox, { backgroundColor: themeMode.card }]}>
                    <Text style={[styles.sectionTitle, { color: themeMode.textPrimary }]}>Customer Details</Text>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Phone :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{phoneNumber}</Text>
                    </View>
                    {userId?.email && (
                        <View style={styles.textbox}>
                            <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Email :</Text>
                            <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{userId?.email}</Text>
                        </View>
                    )}
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Address :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{serviceLocation?.address}</Text>
                    </View>

                    {/* Quick Contact Buttons */}
                    {phoneNumber && (
                        <View style={{ flexDirection: 'row', marginTop: 12, gap: 8 }}>
                            <TouchableOpacity
                                onPress={() => Linking.openURL(`tel:${phoneNumber}`)}
                                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: '#f0fdf4', paddingVertical: 10, borderRadius: 10 }}
                            >
                                <Ionicons name="call" size={15} color="#16a34a" />
                                <Text style={{ color: '#16a34a', fontFamily: FONTS.bold, fontSize: 12 }} numberOfLines={1}>Call</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => Linking.openURL(`whatsapp://send?phone=91${phoneNumber}`)}
                                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: '#f0fdf4', paddingVertical: 10, borderRadius: 10 }}
                            >
                                <Ionicons name="logo-whatsapp" size={15} color="#16a34a" />
                                <Text style={{ color: '#16a34a', fontFamily: FONTS.bold, fontSize: 12 }} numberOfLines={1}>WhatsApp</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => {
                                    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(serviceLocation?.address || '')}`;
                                    Linking.openURL(url);
                                }}
                                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: '#eff6ff', paddingVertical: 10, borderRadius: 10 }}
                            >
                                <Ionicons name="navigate" size={15} color="#2563eb" />
                                <Text style={{ color: '#2563eb', fontFamily: FONTS.bold, fontSize: 12 }} numberOfLines={1}>Maps</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Payment Summary */}
                <View style={[styles.pricedetailbox, { backgroundColor: themeMode.card }]}>
                    <Text style={[styles.sectionTitle, { color: themeMode.textPrimary }]}>Payment Summary</Text>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Units / Floors :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{numberOfFloors} (At ₹{pricePerFloor}/unit)</Text>
                    </View>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Base Total :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>₹ {totalAmount}</Text>
                    </View>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Discount :</Text>
                        <Text style={[styles.textdetail, { color: COLORS.success }]}>- ₹ {discountAmount || "0"}</Text>
                    </View>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Tax :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>₹ {taxAmount || "0"}</Text>
                    </View>
                    <View style={[styles.line, { borderBottomColor: themeMode.border, marginVertical: 12 }]} />
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textPrimary, fontFamily: FONTS.bold, fontSize: 16 }]}>Final Amount :</Text>
                        <Text style={[styles.textdetail, { color: COLORS.primary, fontFamily: FONTS.bold, fontSize: 18 }]}>₹ {finalPayableAmount}</Text>
                    </View>
                    <View style={[styles.line, { borderBottomColor: themeMode.border, marginVertical: 12 }]} />
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Payment Method :</Text>
                        <Text style={[styles.textdetail, { color: themeMode.textPrimary }]}>{paymentMethod}</Text>
                    </View>
                    <View style={styles.textbox}>
                        <Text style={[styles.textheading, { color: themeMode.textSecondary }]}>Payment Status :</Text>
                        <Text style={[styles.textdetail, { color: paymentStatus === 'PAID' ? COLORS.success : '#ea580c' }]}>{paymentStatus}</Text>
                    </View>
                </View>

                {/* ✅ Action Buttons — PENDING: ACCEPT + REJECT */}
                {isPending && (
                    <View style={styles.actionRow}>
                        <TouchableOpacity
                            style={[styles.detailActionBtn, { backgroundColor: '#fef2f2', flex: 1, marginRight: 10 }]}
                            onPress={() => openModal('REJECT')}
                            disabled={isSubmitting}
                        >
                            <Ionicons name="close-circle" size={18} color="#dc2626" />
                            <Text style={[styles.detailActionText, { color: '#dc2626' }]}>Reject</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.detailActionBtn, { backgroundColor: '#22c55e', flex: 1 }]}
                            onPress={() => openModal('ACCEPT')}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <>
                                    <Ionicons name="checkmark-circle" size={18} color="#fff" />
                                    <Text style={[styles.detailActionText, { color: '#fff' }]}>Accept</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                )}

                {/* ✅ Action Buttons — ACCEPTED: COMPLETE + REJECT */}
                {isAccepted && (
                    <View style={styles.actionRow}>
                        <TouchableOpacity
                            style={[styles.detailActionBtn, { backgroundColor: '#fef2f2', flex: 1, marginRight: 10 }]}
                            onPress={() => openModal('REJECT')}
                            disabled={isSubmitting}
                        >
                            <Ionicons name="close-circle" size={18} color="#dc2626" />
                            <Text style={[styles.detailActionText, { color: '#dc2626' }]}>Reject</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.detailActionBtn, { backgroundColor: '#3b82f6', flex: 1 }]}
                            onPress={() => openModal('COMPLETE')}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <>
                                    <Ionicons name="checkmark-done-circle" size={18} color="#fff" />
                                    <Text style={[styles.detailActionText, { color: '#fff' }]}>Complete</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* Booking Action Modal — ACCEPT / REJECT / COMPLETE */}
            <BookingActionModal
                isVisible={modalVisible}
                type={modalType}
                bookingId={bookingId}
                onClose={() => setModalVisible(false)}
                onSubmit={handleActionSubmit}
                isLoading={isSubmitting}
            />

            {/* Status Result Modal */}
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

export default ServiceBookingDetails;
