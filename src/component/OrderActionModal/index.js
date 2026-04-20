import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, useColorScheme, Image, TouchableOpacity } from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { RNToasty } from 'react-native-toasty';
import { COLORS, Theme, images } from '../../constants';
import styles from './styles';
import Cartbtn from '../Cartbtn';
import CustomModal from '../CustomModal';

const OrderActionModal = ({ 
    type = 'working', 
    isVisible, 
    onClose, 
    orderId, 
    onSuccess,
    UpdateWorkingApi, 
    UpdateCompleteApi,
    ResendOrderOtpApi
}) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [countdown, setCountdown] = useState(30);
    const [canResend, setCanResend] = useState(false);

    const resetFields = () => {
        setOtp('');
        setLoading(false);
    };

    useEffect(() => {
        if (!isVisible) {
            resetFields();
        } else {
            setCountdown(30);
            setCanResend(false);
        }
    }, [isVisible]);

    useEffect(() => {
        let timer;
        if (isVisible && countdown > 0) {
            timer = setInterval(() => {
                setCountdown(prev => prev - 1);
            }, 1000);
        } else if (countdown === 0) {
            setCanResend(true);
            clearInterval(timer);
        }
        return () => clearInterval(timer);
    }, [isVisible, countdown]);

    const handleSubmit = () => {
        if (otp.length !== 4) {
            return RNToasty.Normal({ title: "Please enter 4-digit OTP" });
        }
        
        setLoading(true);
        if (type === 'working') {
            UpdateWorkingApi(orderId, { workingOtp: Number(otp) }, (isLoading, status) => {
                setLoading(isLoading);
                if (status === 'success' || status === true) {
                    onSuccess && onSuccess(orderId, 'working');
                    onClose();
                }
            });
        } else {
            UpdateCompleteApi(orderId, { completedOtp: otp }, (isLoading, status) => {
                setLoading(isLoading);
                if (status === 'success' || status === true) {
                    onSuccess && onSuccess(orderId, 'completed');
                    onClose();
                }
            });
        }
    };
    const handleResend = () => {
        if (canResend) {
            ResendOrderOtpApi(orderId, (isLoading, status) => {
                if (status === 'success') {
                    setCountdown(30);
                    setCanResend(false);
                }
            });
        }
    };

    return (
        <CustomModal
            isVisible={isVisible}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
        >
            <View style={styles.container}>
                <Text style={[styles.title, { color: themeMode.textPrimary }]}>
                    {type === 'working' ? 'OTP Verification' : 'Final Verification'}
                </Text>

                <ScrollView 
                    showsVerticalScrollIndicator={false} 
                    style={{ width: '100%' }} 
                    contentContainerStyle={{ alignItems: 'center', paddingBottom: 40 }}
                >
                    <Image source={images.mask} style={styles.maskImg} resizeMode='contain' />

                    {type === 'complete' && (
                        <Text style={[styles.sectionLabel, { color: themeMode.textPrimary, textAlign: 'center', marginTop: 10 }]}>
                            Enter Completion OTP to close order
                        </Text>
                    )}

                    <OTPInputView
                        style={styles.otpCheckStyle}
                        pinCount={4}
                        code={otp}
                        onCodeChanged={setOtp}
                        autoFocusOnLoad={false}
                        codeInputFieldStyle={[
                            styles.underlineStyleBase, 
                            { 
                                color: themeMode.textPrimary, 
                                borderColor: themeMode.border,
                                backgroundColor: isDark ? COLORS.secondary : COLORS.surface 
                            }
                        ]}
                        codeInputHighlightStyle={styles.underlineStyleHighLighted}
                    />

                    <Cartbtn 
                        text={"Verify"}
                        btnstyle={styles.submitBtn}
                        loadingIndicator={loading}
                        disabled={otp.length < 4}
                        onPress={handleSubmit}
                    />

                    <View style={styles.resendRow}>
                        {canResend ? (
                            <TouchableOpacity onPress={handleResend} activeOpacity={0.7}>
                                <Text style={styles.resendText}>Resend OTP</Text>
                            </TouchableOpacity>
                        ) : (
                            <Text style={[styles.timerText, { color: themeMode.textSecondary }]}>
                                Resend OTP in 00:{countdown < 10 ? `0${countdown}` : countdown}
                            </Text>
                        )}
                    </View>
                </ScrollView>
            </View>
        </CustomModal>
    );
};

export default OrderActionModal;


