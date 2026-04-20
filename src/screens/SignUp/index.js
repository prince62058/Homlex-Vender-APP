import { View, Text, StatusBar, ScrollView, } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import Cartbtn from '../../component/Cartbtn'
import InputText from '../../component/InputText'
import { COLORS, FONTS, SIZES, Theme, images } from '../../constants'
import { SendOtpApi } from '../../redux/actions/authActions'
import { connect } from 'react-redux'
import { useColorScheme, Image } from 'react-native'


const SignUp = ({ navigation, route, SendOtpApi }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const [loadingIndicator, setLoadingIndicator] = useState(false)
    const [poatData, setPoatData] = useState({
        hashKey: "BAAPTOBAPPHOTAHAIBETA",
        phoneNumber: route?.params?.postData?.phoneNumber,
        fullName: null,
        userType: "PARTNER",
        email: null
    })

    const [errorData, setErrorData] = useState({
        fullName: null,
        email: null
    })

    const handleChange = (name, value) => {
        setPoatData({
            ...poatData,
            [name]: value
        })
    }

    const handleErrorChange = (name, value) => {
        setErrorData({
            ...errorData,
            [name]: value
        })
    }

    const Data = {
        phoneNumber: route?.params?.postData?.phoneNumber,
        check: false
    }


    const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled' >
                <StatusBar backgroundColor={themeMode.background} barStyle={isDark ? "light-content" : "dark-content"} />
                <View style={[styles.innercontainer, { backgroundColor: themeMode.background }]}>
                    <View style={styles.logobox}>
                        <Image source={images.logo} style={styles.logo} resizeMode='contain' />
                    </View>
                    <View style={styles.textbox}>
                        <Text style={[styles.title, { color: themeMode.textPrimary }]}>
                            Create an Account
                        </Text>
                        <Text style={[styles.description, { color: themeMode.textSecondary, width: '100%' }]}>
                            +91 {route?.params?.postData?.phoneNumber}
                        </Text>
                    </View>
                    <InputText
                        label={"Full Name"}
                        placeholder={"Full Name"}
                        value={poatData?.fullName}
                        onChangeText={(text) => {
                            handleChange("fullName", text)
                            if (text) {
                                handleErrorChange("fullName", null)
                            } else {
                                handleErrorChange("fullName", "Name is required *")
                            }
                        }}
                        errorMsg={errorData?.fullName}
                    />
                    <InputText
                        label={"Email"}
                        placeholder={"Email"}
                        value={poatData?.email}
                        onChangeText={(text) => {
                            handleChange("email", text)
                            if (text) {
                                if (reg.test(text)) {
                                    handleErrorChange("email", null)
                                } else {
                                    handleErrorChange("email", "Please enter valid email *")
                                }
                            } else {
                                handleErrorChange("email", "Email is required *")
                            }
                        }}
                        errorMsg={errorData?.email}
                    />

                    <Cartbtn
                        text={"Sign Up"}
                        btnstyle={styles.btnstyle}
                        loadingIndicator={loadingIndicator}
                        disabled={loadingIndicator || !poatData.fullName || !poatData.email || !!errorData?.fullName || !!errorData?.email}
                        onPress={() => {
                            if (poatData.fullName && poatData.email) {
                                if (!errorData?.fullName && !errorData?.email) {
                                    SendOtpApi(Data, navigation, (data) => setLoadingIndicator(data), poatData)
                                }
                            }
                        }}
                    />
                </View>
            </ScrollView>
        </View>

    )
}

const mapStateToProps = (state) => ({})

const mapDispatchToProps = {
    SendOtpApi
}

export default connect(mapStateToProps, mapDispatchToProps)(SignUp)