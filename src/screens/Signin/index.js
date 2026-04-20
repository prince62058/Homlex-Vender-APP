import { View, Text, StatusBar, ScrollView, useColorScheme, Image } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import Cartbtn from '../../component/Cartbtn'
import InputText from '../../component/InputText'
import { useDispatch } from 'react-redux'
import { sendOtp } from '../../redux/homelyx/slices/auth/authSlice'
import { Theme, images } from '../../constants'
import { RNToasty } from 'react-native-toasty'

const Signin = ({ navigation }) => {
    const themeMode = useColorScheme() === 'dark' ? Theme.dark : Theme.light;
    const isDark = useColorScheme() === 'dark';
    const dispatch = useDispatch();

    const [loadingIndicator, setLoadingIndicator] = useState(false)
    const [error, setError] = useState(null)
    const [postData, setPostData] = useState({
        phoneNumber: null,
        check: true
    })

    const handleChange = (name, value) => {
        setPostData({
            ...postData,
            [name]: value
        })
    }

    const handleLogin = async () => {
        if (postData.phoneNumber && postData.phoneNumber.length == 10 && !error) {
            setLoadingIndicator(true)
            try {
                // Call RTK sendOtp thunk and wait for fulfillment
                const result = await dispatch(sendOtp(postData)).unwrap()
                // console.log("✅ [Signin Response]:", result)
                setLoadingIndicator(false)

                // Assuming success navigate to Varification
                if (result?.success) {
                    RNToasty.Success({ title: result?.message || "OTP Sent Successfully" })
                    navigation.navigate("Varification", { postData: postData, page: "login" })
                } else {
                    const msg = result?.message || "Failed to send OTP"
                    setError(msg)
                    RNToasty.Error({ title: msg })
                }
            } catch (err) {
                setLoadingIndicator(false)
                const msg = err || "Something went wrong. Please try again."
                setError(msg)
                RNToasty.Error({ title: msg })
            }
        } else {
            setError("Please enter 10 digit mobile no. *")
        }
    }

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled' >
                <StatusBar backgroundColor={themeMode.background} barStyle={isDark ? "light-content" : "dark-content"} />
                <View style={[styles.innercontainer, { backgroundColor: themeMode.background }]}>
                    <View style={styles.headerSpace}>
                        <View style={styles.logoContainer}>
                            <Image source={images.logoEasy} style={styles.logo} resizeMode="contain" />
                        </View>
                        <Text style={[styles.title, { color: themeMode.textPrimary }]}>
                            Hello Again!
                        </Text>
                        <Text style={[styles.description, { color: themeMode.textSecondary }]}>
                            Welcome back you’ve
                            been missed!
                        </Text>
                    </View>
                    <InputText
                        label={"Sign in"}
                        placeholder={"Phone Number"}
                        keyboardType={'phone-pad'}
                        allowDecimal={false}
                        maxLength={10}
                        value={postData?.phoneNumber}
                        errorMsg={error}
                        onChangeText={(text) => {
                            handleChange("phoneNumber", text)
                            if (text) {
                                if (text.length == 10) {
                                    setError(null)
                                } else {
                                    setError("Please enter 10 digit mobile no. *")
                                }
                            } else {
                                setError("Please enter mobile no. *")
                            }
                        }}

                    />
                    <Cartbtn
                        text={"Sign in"}
                        btnstyle={styles.btnstyle}
                        disabled={loadingIndicator || !!error || !postData?.phoneNumber || postData?.phoneNumber?.length < 10}
                        loadingIndicator={loadingIndicator}
                        onPress={handleLogin}
                    />
                </View>
            </ScrollView>
        </View>

    )
}

export default Signin