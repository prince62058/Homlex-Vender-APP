import { View, Text, StatusBar, ScrollView, Image, TouchableOpacity, useColorScheme } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles'
import { COLORS, icons, images, Theme, FONTS, SIZES } from '../../constants'
import Profilecart from '../../component/Profilecart'
import { logout } from '../../redux/homelyx/slices/auth/authSlice'
import { useDispatch, useSelector } from 'react-redux'
import { http2 } from '../../services/api'
import { GenerateIdCardApi, GetIdCardApi } from '../../redux/actions/homeAction'
import ModalLoading from '../../component/ModalLoading'
import Ionicons from 'react-native-vector-icons/Ionicons'
import AppHeader from '../../component/AppHeader'
import { useTheme } from '../../utils/useTheme'
import CustomModal from '../../component/CustomModal'
import Cartbtn from '../../component/Cartbtn'

const Profile = ({ navigation }) => {
    const dispatch = useDispatch()
    const { isDark, themeMode } = useTheme();

    // ✅ READ FROM MODERN REDUX TOOLKIT STATE
    const user = useSelector(state => state.homelyx_auth?.user)
    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile)
    const getIdCard = useSelector(state => state.home?.getIdCard)

    const [loadingIndicator, setLoadingIndicator] = useState(false)
    const [showLogoutModal, setShowLogoutModal] = useState(false)

    useEffect(() => {
        // Fetch legacy data if needed
        dispatch(GetIdCardApi())
    }, [dispatch])

    const handleLogout = () => {
        setShowLogoutModal(true)
    };

    const confirmLogout = () => {
        setShowLogoutModal(false)
        dispatch(logout());
    };

    const handleGenerateIdCard = () => {
        dispatch(GenerateIdCardApi(navigation, (loading) => setLoadingIndicator(loading)));
    };

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Profile" showBack={false} />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Premium Header */}
                <View style={[styles.headerGradient, { backgroundColor: isDark ? themeMode.surface : '#F8FAFC' }]}>
                    <View style={[styles.profileImageBox, { borderColor: themeMode.border }]}>
                        {partnerProfile?.selfie?.image ?
                            <Image
                                source={{ uri: http2 + partnerProfile?.selfie?.image }}
                                style={styles.prfileimg}
                                resizeMode='cover'
                            />
                            :
                            <View style={styles.userIconMain}>
                                <Ionicons name="person" size={50} color={isDark ? COLORS.gray300 : COLORS.gray200} />
                            </View>
                        }
                    </View>

                    <View style={styles.infoContainer}>
                        <Text style={[styles.textname, { color: themeMode.textPrimary }]} numberOfLines={1} ellipsizeMode='tail'>
                            {partnerProfile?.fullName || partnerProfile?.name || user?.fullName || 'Partner Name'}
                        </Text>
                        <Text style={[styles.textemail, { color: themeMode.textSecondary }]} numberOfLines={1} ellipsizeMode='tail'>
                            {partnerProfile?.email || user?.email || 'email@example.com'}
                        </Text>

                        {/* Verified Badge */}
                        <View style={[styles.badgeContainer, { backgroundColor: isDark ? 'rgba(34, 197, 94, 0.1)' : COLORS.successLight }]}>
                            <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
                            <Text style={styles.badgeText}>
                                {partnerProfile?.idDocument?.status === 'APPROVED' ? 'Verified Partner' : 'Verification Pending'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Menu Section */}
                <View style={styles.menuContainer}>
                    <Profilecart
                        text={"Edit Profile"}
                        leftIcon={"person_outline"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("EditProfile")}
                    />
                    <Profilecart
                        text={"Download ID Card"}
                        leftIcon={"id_card"}
                        icon={icons.arrowright}
                        onPress={handleGenerateIdCard}
                    />
                    <Profilecart
                        text={"Payment Methods"}
                        leftIcon={"card_outline"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("MyBanks")}
                    />

                    {/* <Profilecart
                        text={"Support Chat"}
                        leftIcon={"chatbubble_outline"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("SupportChat")}
                    /> */}
                    <View style={{ height: 1, backgroundColor: themeMode.border, marginVertical: 10, opacity: 0.5 }} />

                    <Profilecart
                        text={"About Us"}
                        leftIcon={"info_outline"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("AboutUs")}
                    />
                    <Profilecart
                        text={"Privacy & Policy"}
                        leftIcon={"shield_outline"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("PrivacyandPolicy")}
                    />
                    <Profilecart
                        text={"Terms & Conditions"}
                        leftIcon={"document_text"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("TermsandCondition")}
                    />
                    <Profilecart
                        text={"Contact Us"}
                        leftIcon={"chatbox"}
                        icon={icons.arrowright}
                        onPress={() => navigation.navigate("Contact")}
                    />

                    <View style={styles.logoutItem}>
                        <Profilecart
                            text={"Logout"}
                            leftIcon={"logout"}
                            textstyle={styles.logoutText}
                            onPress={handleLogout}
                        />
                    </View>

                    <View style={{ height: 100 }} />
                </View>
            </ScrollView>

            <ModalLoading visible={loadingIndicator} />

            {/* Logout Confirmation Modal */}
            <CustomModal
                isVisible={showLogoutModal}
                onBackdropPress={() => setShowLogoutModal(false)}
                onBackButtonPress={() => setShowLogoutModal(false)}
                containerStyle={{ padding: 25, borderRadius: 24 }}
            >
                <Text style={[styles.modalTitle, { color: themeMode.textPrimary }]}>Confirm Logout</Text>
                <Text style={[styles.modalMessage, { color: themeMode.textSecondary }]}>
                    Are you sure you want to log out from your account?
                </Text>

                <View style={styles.modalBtnContainer}>
                    <Cartbtn
                        text={"Logout"}
                        onPress={confirmLogout}
                        btnstyle={{ backgroundColor: COLORS.danger, width: SIZES.width * 0.8 }}
                    />
                    <TouchableOpacity
                        onPress={() => setShowLogoutModal(false)}
                        style={{ marginTop: 5, padding: 10 }}
                    >
                        <Text style={{ color: themeMode.textSecondary, fontFamily: FONTS.bold, fontSize: 16 }}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </CustomModal>
        </View>
    )
}

export default Profile;