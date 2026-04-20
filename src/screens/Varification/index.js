import { View, Text, StatusBar, ScrollView, TouchableOpacity, useColorScheme, Dimensions } from 'react-native'
const { height, width } = Dimensions.get("window")
import React, { useState, useEffect } from 'react'
import styles from './styles'
import Cartbtn from '../../component/Cartbtn'
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { useDispatch } from 'react-redux';
import { verifyOtp, sendOtp } from '../../redux/homelyx/slices/auth/authSlice'
import { Theme } from '../../constants'
import { RNToasty } from 'react-native-toasty'
import NotificationService from '../../notifications/NotificationService'


const Varification = ({ route }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const dispatch = useDispatch();

    const routes = route.params

    const [currtime, setcurrtime] = useState(30);
    const [otpCode, setOtpCode] = useState('')
    const [otpError, setOtpError] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [loadingIndicator, setLoadingIndicator] = useState(false)


    useEffect(() => {
        const timer = setTimeout(() => {
            if (currtime > 0) {
                setcurrtime(prev => prev - 1)
            }
        }, 1000)
        return () => clearTimeout(timer)
    }, [currtime])

    const handleSubmit = async (code) => {
        setOtpError(false)
        setErrorMessage('')
        setLoadingIndicator(true)

        // 🔔 FCM Token smart sync — sirf tab bhejo jab naya ho ya pehli baar ho
        const fcmToken = await NotificationService.getSyncedToken();

        const payload = {
            phoneNumber: Number(routes?.postData?.phoneNumber),
            otp: code,
            // Send both keys to be safe: some backends expect `customerFcmToken`,
            // partners expect `partnerFcmToken`. Sending both does not change UI.
            ...(fcmToken && { partnerFcmToken: fcmToken, partnerFcmToken: fcmToken })
        }

        console.log('📤 [OTP] Payload:', payload);

        try {
            // partnerVerify API via verifyOtp Redux Thunk
            const res = await dispatch(verifyOtp(payload)).unwrap()
            // console.log("✅ [OTPScreen - Verify Response]:", res)
            setLoadingIndicator(false)
            if (res?.success) {
                RNToasty.Success({ title: res?.message || "Login Successful" })
            } else {
                const msg = res?.message || "Invalid OTP"
                setErrorMessage(msg)
                RNToasty.Error({ title: msg })
                setOtpError(true)
            }
        } catch (error) {
            setLoadingIndicator(false)
            setOtpError(true)
            const msg = error || "Invalid OTP"
            setErrorMessage(msg)
            RNToasty.Error({ title: msg })
        }
    }

    const handleResend = async () => {
        setcurrtime(30)
        setOtpError(false)
        setErrorMessage('')
        if (routes?.postData) {
            try {
                const res = await dispatch(sendOtp(routes.postData)).unwrap()
                // console.log("✅ [OTPScreen - Resend Response]:", res)
                if (res?.success) {
                    RNToasty.Success({ title: res?.message || "OTP Resent Successfully" })
                } else {
                    const msg = res?.message || "Failed to resend OTP"
                    setErrorMessage(msg)
                    RNToasty.Error({ title: msg })
                    setOtpError(true)
                }
            } catch (e) {
                // console.log("Resend fail:", e)
                const msg = e || "Failed to resend OTP"
                setErrorMessage(msg)
                RNToasty.Error({ title: msg })
                setOtpError(true)
            }
        }
    }

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <ScrollView showsVerticalScrollIndicator={false} >
                <StatusBar backgroundColor={themeMode.background} barStyle={isDark ? "light-content" : "dark-content"} />
                <View style={[styles.innercontainer, { backgroundColor: themeMode.background }]}>
                    <View style={styles.textbox}>
                        <Text style={[styles.title, { color: themeMode.textPrimary }]}>
                            Verification code
                        </Text>
                        <Text style={[styles.description, { color: themeMode.textSecondary }]}>
                            We just sent a verification code to your phone. Check your inbox.
                        </Text>
                    </View>
                    <OTPInputView
                        style={styles.otpCheck}
                        pinCount={4}
                        autoFocusOnLoad
                        code={otpCode}
                        codeInputFieldStyle={[
                            styles.underlineStyleBase,
                            {
                                borderColor: themeMode.border,
                                backgroundColor: themeMode.surface,
                                color: themeMode.textPrimary
                            }
                        ]}
                        codeInputHighlightStyle={[
                            styles.underlineStyleHighLighted,
                            {
                                borderColor: themeMode.primary,
                                shadowColor: themeMode.primary,
                                shadowOffset: { width: 0, height: 0 },
                                shadowOpacity: 0.5,
                                shadowRadius: 5,
                                elevation: 5,
                                backgroundColor: isDark ? '#1F3A4B' : '#E8F4FD'
                            }
                        ]}
                        onCodeFilled={(code => {
                            handleSubmit(code)
                        })}
                        onCodeChanged={(code => {
                            setOtpCode(code)
                            if (code.length <= 3) {
                                setOtpError(false)
                                setErrorMessage('')
                            }
                        })}
                    />
                    <View style={{ height: 25, justifyContent: 'center' }}>
                        {otpError && (
                            <Text style={[styles.otpError, { color: themeMode.danger, textAlign: 'center', marginLeft: 0 }]}>
                                {errorMessage}
                            </Text>
                        )}
                    </View>

                    <Cartbtn text={"Continue"} btnstyle={[styles.btnstyle, { marginTop: height * 0.02 }]}
                        loadingIndicator={loadingIndicator}
                        disabled={loadingIndicator || otpCode.length < 4}
                        onPress={() => { handleSubmit(otpCode) }} />
                    {
                        currtime > 0 ?
                            <View style={styles.resendbox}>
                                <Text style={[styles.resendtext, { color: themeMode.textSecondary }]}>
                                    Re-send code in
                                </Text>
                                {
                                    currtime < 10 ?
                                        <Text style={styles.timing}>
                                            00:0{currtime}
                                        </Text> :
                                        <Text style={styles.timing}>
                                            00:{currtime}
                                        </Text>
                                }
                            </View>
                            :
                            <TouchableOpacity style={[styles.btnsendcode, { alignSelf: 'center', marginTop: height * 0.03 }]}
                                activeOpacity={0.5} onPress={handleResend}
                            >
                                <Text style={styles.resendtexttime}>
                                    Resend Code
                                </Text>
                            </TouchableOpacity>
                    }

                </View>
            </ScrollView>
        </View>

    )
}

export default Varification
