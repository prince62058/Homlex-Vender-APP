import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import Modal from 'react-native-modal';
import { COLORS, FONTS, Theme } from '../constants';
import { useTheme } from '../utils/useTheme';

const BookingActionModal = ({ 
    isVisible, 
    type, // 'ACCEPT', 'REJECT', 'COMPLETE'
    bookingId, 
    onClose, 
    onSubmit, // Form signature: (bookingId, action, reason) => Promise
    isLoading
}) => {
    const { isDark, themeMode } = useTheme();
    const [reason, setReason] = useState('');

    const getModalContent = () => {
        switch (type) {
            case 'REJECT':
                return {
                    title: 'Reject Service Booking',
                    desc: 'Please provide a reason for rejecting this booking. This will be sent to the customer.',
                    buttonText: 'Submit Rejection',
                    color: '#dc2626',
                    requireInput: true
                };
            case 'COMPLETE':
                return {
                    title: 'Complete Service',
                    desc: 'Are you sure you have successfully completed this service job for the customer?',
                    buttonText: 'Mark Completed',
                    color: '#16a34a',
                    requireInput: false
                };
            case 'ACCEPT':
            default:
                return {
                    title: 'Accept Service Booking',
                    desc: 'Are you sure you want to accept and commit to this service booking?',
                    buttonText: 'Accept Booking',
                    color: '#2563eb',
                    requireInput: false
                };
        }
    };

    const content = getModalContent();

    const handleSubmit = () => {
        if (content.requireInput && !reason.trim()) {
            return;
        }
        onSubmit(bookingId, type, reason.trim());
    };

    const handleClose = () => {
        setReason('');
        onClose();
    };

    return (
        <Modal
            isVisible={isVisible}
            onBackdropPress={!isLoading ? handleClose : undefined}
            onBackButtonPress={!isLoading ? handleClose : undefined}
            useNativeDriver
            style={styles.modal}
        >
            <View style={[styles.container, { backgroundColor: themeMode.card }]}>
                <Text style={[styles.title, { color: themeMode.textPrimary }]}>{content.title}</Text>
                <Text style={[styles.desc, { color: themeMode.textSecondary }]}>{content.desc}</Text>

                {content.requireInput && (
                    <TextInput
                        style={[styles.input, { 
                            backgroundColor: isDark ? '#1e293b' : '#f8fafc',
                            color: themeMode.textPrimary,
                            borderColor: themeMode.border
                        }]}
                        placeholder="Type reason here..."
                        placeholderTextColor="#94a3b8"
                        multiline
                        textAlignVertical="top"
                        value={reason}
                        onChangeText={setReason}
                    />
                )}

                <View style={styles.btnRow}>
                    <TouchableOpacity 
                        style={[styles.btn, styles.cancelBtn, { borderColor: themeMode.border }]} 
                        onPress={handleClose}
                        disabled={isLoading}
                    >
                        <Text style={[styles.btnText, { color: themeMode.textPrimary }]}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.btn, { backgroundColor: content.color, opacity: (content.requireInput && !reason.trim()) ? 0.5 : 1 }]} 
                        onPress={handleSubmit}
                        disabled={isLoading || (content.requireInput && !reason.trim())}
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#FFF" size="small" />
                        ) : (
                            <Text style={[styles.btnText, { color: '#FFF' }]}>{content.buttonText}</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end',
    },
    container: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 34,
        width: '100%',
    },
    title: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        marginBottom: 8,
    },
    desc: {
        fontSize: 14,
        fontFamily: FONTS.medium,
        marginBottom: 20,
    },
    input: {
        height: 100,
        borderRadius: 12,
        padding: 16,
        fontSize: 14,
        fontFamily: FONTS.regular,
        borderWidth: 1,
        marginBottom: 20,
    },
    btnRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    btn: {
        flex: 1,
        height: 50,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelBtn: {
        marginRight: 10,
        borderWidth: 1,
        backgroundColor: 'transparent',
    },
    btnText: {
        fontSize: 15,
        fontFamily: FONTS.bold,
    }
});

export default BookingActionModal;
