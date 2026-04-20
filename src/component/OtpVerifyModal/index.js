import React from 'react';
import { View, Text, Image, useColorScheme } from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import CustomModal from '../CustomModal';
import Cartbtn from '../Cartbtn';
import styles from './styles';
import { images, Theme, COLORS } from '../../constants';

const OtpVerifyModal = ({ isVisible, otp, setOtp, onVerify, loadingIndicator, onClose, title, children }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    return (
        <CustomModal
            isVisible={isVisible}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
        >
            <View style={{ width: '100%', alignItems: 'center' }}>
                {children}

                <Text style={[styles.titletext, { color: themeMode.textPrimary }]}>
                    {title || 'OTP Verification'}
                </Text>

                <Image source={images.mask} style={styles.maskimg} resizeMode='contain' />

                <OTPInputView
                    style={styles.otpCheck}
                    pinCount={4}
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
                    onCodeChanged={(code => setOtp(code))}
                />

                <Cartbtn
                    text={"Verify"}
                    btnstyle={styles.btnstyle}
                    loadingIndicator={loadingIndicator}
                    disabled={otp.length < 4}
                    onPress={onVerify}
                />
            </View>
        </CustomModal>
    );
};

export default OtpVerifyModal;
