import { View, Text, StatusBar, ScrollView, TouchableOpacity, Image, useColorScheme, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles'
import Cartbtn from '../../component/Cartbtn'
import InputText from '../../component/InputText'
import { useDispatch, useSelector } from 'react-redux'
import { getPartnerProfileThunk, putUpdateUserThunk, updatePartnerProfileThunk } from '../../redux/homelyx/slices/auth/authSlice'
import { SIZES, icons, Theme, COLORS, FONTS } from '../../constants'
import ImagePicker from 'react-native-image-crop-picker';
import { http2 } from '../../services/api'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { RNToasty } from 'react-native-toasty'
import AppHeader from '../../component/AppHeader'
import { useTheme } from '../../utils/useTheme'

const EditProfile = ({ navigation }) => {
    const dispatch = useDispatch()
    const { isDark, themeMode } = useTheme();

    // ✅ READ FROM MODERN REDUX TOOLKIT STATE
    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile)
    const user = useSelector(state => state.homelyx_auth?.user)
    const authId = useSelector(state => state.homelyx_auth?.id)

    const [loadingIndicator, setLoadingIndicator] = useState(false)
    const [firstImage, setFirstImage] = useState(null)
    const [img, setImg] = useState(null)

    const [postData, setPostData] = useState({
        fullName: '',
        email: '',
        address: '',
        selfie: null
    })

    const [errorData, setErrorData] = useState({
        fullName: null,
        email: null
    })

    // Populate data when partnerProfile loads
    useEffect(() => {
        if (partnerProfile) {
            setPostData({
                fullName: partnerProfile.name || user?.fullName || '',
                email: partnerProfile.email || user?.email || '',
                address: partnerProfile.address || '',
                selfie: null
            })
            if (partnerProfile?.selfie?.image) {
                setFirstImage(http2 + partnerProfile.selfie.image)
            }
        }
    }, [partnerProfile, user])

    const handleChange = (name, value) => {
        setPostData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleErrorChange = (name, value) => {
        setErrorData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const Pickercamera = () => {
        ImagePicker.openCamera({
            width: 400,
            height: 400,
            cropping: true,
        }).then(image => {
            setFirstImage(image.path)
            setImg(image.path)
            handleChange("selfie", {
                uri: image.path,
                name: image.filename || `${Date.now()}-${image.path.slice(-10)}`,
                type: image.mime
            })
        }).catch(err => {
            // console.log("Camera Error:", err)
        });
    }

    const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    const handleUpdate = () => {
        if (!postData.fullName || !postData.email) {
            setErrorData({
                fullName: postData?.fullName ? null : "Name is required *",
                email: postData?.email ? errorData?.email : "Email is required *"
            })
            return;
        }

        if (errorData.fullName || errorData.email) return;

        setLoadingIndicator(true);

        const userId = partnerProfile?.userId;
        const partnerProfileId = partnerProfile?._id;

        // console.log("🚀 [EditProfile] Updating User ID:", userId, "Profile ID:", partnerProfileId);

        // ✅ Simultaneous update: Update BOTH the User account and the Partner Profile record
        // This ensures the changes are reflected on the Home Screen (which reads from partnerProfile)
        Promise.all([
            dispatch(putUpdateUserThunk({ userId, data: postData })),
            dispatch(updatePartnerProfileThunk({ partnerProfileId, data: postData }))
        ])
            .then(() => {
                setLoadingIndicator(false);
                RNToasty.Success({ title: "Profile updated successfully", position: 'bottom' });
                dispatch(getPartnerProfileThunk()); // Refresh profile data
                navigation.goBack();
            })
            .catch((err) => {
                setLoadingIndicator(false);
                // console.log("❌ [Update Error]:", err);
                const errorMsg = (typeof err === 'string') ? err : (err?.message || "Failed to update profile");
                RNToasty.Error({ title: errorMsg, position: 'bottom' });
            });
    }

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Edit Profile" />

            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled' >
                <View style={styles.innercontainer}>

                    {/* Image Picker Section */}
                    <View style={styles.imagePickerSection}>
                        <View style={[styles.imageContainer, { backgroundColor: isDark ? '#1C1C1E' : '#F4F4F4' }]}>
                            <TouchableOpacity activeOpacity={0.8} style={styles.userTouch}>
                                {firstImage ?
                                    <Image source={{ uri: firstImage }} resizeMode="cover" style={{ width: '100%', height: '100%', borderRadius: 60 }} />
                                    :
                                    <Image source={icons.user} resizeMode="contain" style={styles.userIcon} />
                                }
                            </TouchableOpacity>
                            <TouchableOpacity activeOpacity={0.9} onPress={Pickercamera} style={styles.cameraBadge}>
                                <Ionicons name="camera" size={20} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>
                    </View>


                    <View style={styles.formContainer}>
                        <InputText
                            label={"Full Name"}
                            placeholder={"Enter your full name"}
                            value={postData?.fullName}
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
                            placeholder={"Enter your email address"}
                            value={postData?.email}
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

                        <InputText
                            label={"Address"}
                            placeholder={"Enter your address"}
                            value={postData?.address}
                            onChangeText={(text) => handleChange("address", text)}
                        />

                        {/* ✅ Mobile Number is visible but NOT editable */}
                        <InputText
                            label={"Mobile Number"}
                            value={String(partnerProfile?.phoneNumber || user?.phoneNumber || '')}
                            editable={false}
                        />
                    </View>

                    <Cartbtn
                        text={"Update Profile"}
                        btnstyle={{ marginTop: 30 }}
                        loadingIndicator={loadingIndicator}
                        disabled={loadingIndicator}
                        onPress={handleUpdate}
                    />
                </View>
            </ScrollView>
        </View>
    )
}

export default EditProfile;
