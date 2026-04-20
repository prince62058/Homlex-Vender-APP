import {
    View, Text, StatusBar, ScrollView, Image,
    TouchableOpacity, RefreshControl, useColorScheme, Dimensions
} from 'react-native'
import React, { useState, useEffect, useCallback, useMemo, memo } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import styles from './styles'
import Cartbtn from '../../component/Cartbtn'
import InputText from '../../component/InputText'
import ImagePicker from 'react-native-image-crop-picker';
import Uploadcart from '../../component/Carts/Uploadcart'
import Modal from 'react-native-modal';
import AppStatusBar from '../../component/AppStatusBar';
import Collapsible from 'react-native-collapsible';
import { Theme, icons, images, FONTS } from '../../constants'
import { useDispatch, useSelector } from 'react-redux'
import { GetUserApi } from '../../redux/actions/authActions'
import { logout, getPartnerProfileThunk, createPartnerProfileThunk, updatePartnerProfileThunk } from '../../redux/homelyx/slices/auth/authSlice'
import { BottomSheet } from 'react-native-btr'

import { RNToasty } from 'react-native-toasty'

import { http2 } from '../../services/api'
import LocationModal from '../../component/LocationModal'
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions'
import { Platform } from 'react-native'
import { getCurrentLocationAction } from '../../redux/actions/locationAction'

const { width, height } = Dimensions.get('window');

// ✅ MEMOIZED SUB-COMPONENTS (Moved outside to prevent recreation)
const StepHeader = memo(({ number, title, subtitle, statusText, statusType, isActive, isDone, onPress, noBorder, isDark, themeMode }) => {
    const isApprovedItem = statusType === 'APPROVED';
    const isPendingItem = statusType === 'PENDING';
    const isRejectedItem = statusType === 'REJECTED';

    const numBg = isApprovedItem ? (isDark ? '#1A3D2A' : '#EAF3DE') : isRejectedItem ? (isDark ? '#3D0A0A' : '#FFF1F1') : isPendingItem ? (isDark ? '#3D2A0A' : '#FFF7ED') : isActive ? (isDark ? '#0D2A44' : '#E6F1FB') : (isDark ? '#2A2A2A' : '#F4F4F4');
    const numColor = isApprovedItem ? (isDark ? '#5DCAA5' : '#1D9E75') : isRejectedItem ? (isDark ? '#FF6B6B' : '#E11D48') : isPendingItem ? (isDark ? '#F59E0B' : '#D97706') : isActive ? '#378ADD' : themeMode.textSecondary;
    const borderColor = isApprovedItem ? '#1D9E75' : isRejectedItem ? '#E11D48' : isPendingItem ? '#F59E0B' : isActive ? '#378ADD' : themeMode.border;
    const badgeBg = isApprovedItem ? (isDark ? '#1A3D2A' : '#EAF3DE') : isRejectedItem ? (isDark ? '#3D0A0A' : '#FFF1F1') : isPendingItem ? (isDark ? '#3D2A0A' : '#FFF7ED') : '#EAF3DE';
    const badgeTextColor = isApprovedItem ? (isDark ? '#5DCAA5' : '#1D9E75') : isRejectedItem ? (isDark ? '#FF6B6B' : '#E11D48') : isPendingItem ? (isDark ? '#F59E0B' : '#D97706') : '#1D9E75';

    return (
        <TouchableOpacity
            activeOpacity={0.75}
            onPress={onPress}
            style={{
                backgroundColor: themeMode.surface || (isDark ? '#1C1C1E' : '#FFFFFF'),
                paddingHorizontal: 16, paddingVertical: 14,
                borderRadius: noBorder ? 0 : 16,
                borderWidth: noBorder ? 0 : 1, borderColor,
                marginTop: noBorder ? 0 : 10,
                elevation: (isActive && !noBorder) ? 4 : 0,
            }}
        >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: numBg, justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
                    {isApprovedItem ? <Text style={{ fontSize: 16, color: numColor }}>✓</Text> : <Text style={{ fontSize: 14, fontFamily: FONTS.bold, color: numColor }}>{number}</Text>}
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontFamily: FONTS.bold, color: themeMode.textPrimary }}>{title}</Text>
                    {subtitle && !statusText && <Text style={{ fontSize: 13, fontFamily: FONTS.regular, color: themeMode.textSecondary, marginTop: 1 }}>{subtitle}</Text>}
                    {statusText && (
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
                            <View style={{ backgroundColor: badgeBg, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 2.5 }}>
                                <Text style={{ fontSize: 11, fontFamily: FONTS.bold, color: badgeTextColor }}>{statusText}</Text>
                            </View>
                        </View>
                    )}
                </View>
                <Image source={(isActive || isApprovedItem || isPendingItem || isRejectedItem) ? icons.downarrow : icons.right} style={{ width: 18, height: 18, tintColor: (isActive || isApprovedItem || isPendingItem || isRejectedItem) ? (isApprovedItem ? '#1D9E75' : isRejectedItem ? '#E11D48' : isPendingItem ? '#F59E0B' : '#378ADD') : themeMode.textMuted }} />
            </View>
        </TouchableOpacity>
    );
});

const ProgressBar = memo(({ progress, activeSection, isDark }) => (
    <View style={{ flexDirection: 'row', gap: 6, marginTop: 16 }}>
        {[0, 1, 2].map(i => (
            <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i < progress ? '#1D9E75' : i === (activeSection - 1) ? '#378ADD' : (isDark ? '#333' : '#E5E5E5') }} />
        ))}
    </View>
));

const Completeprofile = ({ navigation }) => {
    const dispatch = useDispatch()
    const isDark = useColorScheme() === 'dark';
    const themeMode = useMemo(() => isDark ? Theme.dark : Theme.light, [isDark]);

    // ✅ READ FROM MODERN REDUX TOOLKIT STATE
    const currentLocation = useSelector(state => state.location?.currentLocation)
    const user = useSelector(state => state.homelyx_auth?.user)
    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile)
    const authId = useSelector(state => state.homelyx_auth?.id) // Fallback ID
    // console.log("partnerProfile", partnerProfile)
    const [imageBottomSheet, setImageBottomSheet] = useState(false)
    const [imageName, setImageName] = useState('')
    const [imageTitle, setImageTitle] = useState('') // Added: to show pick for what
    const [isModalVisible, setModalVisible] = useState(false);
    const [activeSection, setActiveSection] = useState(0);
    const [loadingIndicator, setLoadingIndicator] = useState(false)
    const [errors, setErrors] = useState({}); // Added: to track field errors
    const [scrollRefresh, setScrollRefresh] = useState(false)
    const [locationModalVisible, setLocationModalVisible] = useState(false)
    const [partnerTypeModalVisible, setPartnerTypeModalVisible] = useState(false) // Added: for dropdown
    const [hasLocationPermission, setHasLocationPermission] = useState(true)

    const [postData, setPostData] = useState({
        fullName: null, email: null, address: null, pincode: null,
        longitude: null, latitude: null, userId: null,
        addharNumber: null, selfie: null, frontImage: null, backImage: null, remark: null,
        businessType: null, // Legacy: To distinguish Vendor vs Service
        vendorType: "NULL", // New Enum: ["ECOMMERCE", "SERVICE", "NULL"]
    })

    // ✅ RE-USABLE LOCATION CHECKER
    const verifyLocationLive = useCallback(async () => {
        const permissions = Platform.OS === 'ios'
            ? [PERMISSIONS.IOS.LOCATION_WHEN_IN_USE]
            : [PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION, PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION];

        const statuses = await Promise.all(permissions.map(p => check(p)));
        const allGranted = statuses.every(s => s === RESULTS.GRANTED);

        setHasLocationPermission(allGranted);
        if (!allGranted) {
            setLocationModalVisible(true);
            return false;
        } else {
            // ✅ AUTO-FETCH IF ALREADY GRANTED
            dispatch(getCurrentLocationAction());
        }
        return true;
    }, [dispatch]);

    // ✅ STRICT LOCATION PERMISSION GATE (Focus)
    useFocusEffect(
        useCallback(() => {
            verifyLocationLive();
        }, [verifyLocationLive])
    );

    // ✅ Backup Trigger on Mount
    useEffect(() => {
        dispatch(getPartnerProfileThunk());
    }, [dispatch]);

    useEffect(() => {
        // ✅ ALWAYS populate from currentLocation or partnerProfile (No more 'if (partnerProfile)' blocker)
        setPostData(prev => {
            const next = {
                ...prev,
                // Priority: Current Location (English) > Partner Profile > Previous State
                address: currentLocation?.address || partnerProfile?.address || prev.address,
                pincode: currentLocation?.pinCode || partnerProfile?.pincode || prev.pincode,
                longitude: currentLocation?.longitude || partnerProfile?.longitude || prev.longitude,
                latitude: currentLocation?.latitude || partnerProfile?.latitude || prev.latitude,

                // ✅ user?.fullName first — partnerProfile API doesn't return 'name' & userId is string not object
                name: user?.fullName || partnerProfile?.name || prev.fullName,
                email: user?.email || partnerProfile?.email || prev.email,
                userId: (typeof partnerProfile?.userId === 'string' ? partnerProfile?.userId : partnerProfile?.userId?._id) || user?._id || authId || prev.userId,
                addharNumber: partnerProfile?.idDocument?.addharNumber || prev.addharNumber,
                frontImage: partnerProfile?.idDocument?.frontImage ? { uri: partnerProfile.idDocument.frontImage, isServer: true } : prev.frontImage,
                backImage: partnerProfile?.idDocument?.backImage ? { uri: partnerProfile.idDocument.backImage, isServer: true } : prev.backImage,
                selfie: partnerProfile?.selfie?.image ? { uri: partnerProfile.selfie.image, isServer: true } : prev.selfie,
                businessType: partnerProfile?.businessType || prev.businessType,
                vendorType: partnerProfile?.vendorType || prev.vendorType || "NULL",
            };

            // Deep compare to avoid unnecessary state updates
            if (JSON.stringify(prev) === JSON.stringify(next)) return prev;
            return next;
        })
    }, [user, currentLocation, partnerProfile, authId])

    const handleChange = useCallback((name, value) => {
        setPostData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        setErrors(prev => {
            if (prev[name]) {
                const updated = { ...prev };
                delete updated[name];
                return updated;
            }
            return prev;
        });
    }, [])

    const getImageUri = useCallback((img) => {
        if (!img?.uri) return null;
        if (img.isServer && !img.uri.startsWith('http')) return http2 + img.uri;
        return img.uri;
    }, [])

    const ImagePick = useCallback((cond, type) => {
        const pickerType = type === 'camera' ? 'openCamera' : 'openPicker'
        ImagePicker[pickerType]({ cropping: true }).then(image => {
            const payload = { uri: image.path, name: image.filename || `${Date.now()}-${image.path.slice(-10)}`, type: image.mime }
            handleChange(cond === 'front' ? 'frontImage' : 'backImage', payload)
        });
    }, [handleChange])

    const Pickercamera = useCallback(() => {
        ImagePicker.openCamera({ width: 400, height: 400, cropping: true }).then(image => {
            handleChange('selfie', { uri: image.path, name: image.filename || `${Date.now()}-${image.path.slice(-10)}`, type: image.mime })
        });
    }, [handleChange])

    const onRefresh = useCallback(() => {
        setScrollRefresh(true);
        dispatch(getPartnerProfileThunk());
        // Fetch legacy user data as well just in case
        dispatch(GetUserApi());
        setTimeout(() => setScrollRefresh(false), 1000);
    }, [dispatch]);

    const profileStatus = useMemo(() => partnerProfile?.idDocument?.status || 'NEW', [partnerProfile]);
    const selfieStatus = useMemo(() => partnerProfile?.selfie?.status || 'NEW', [partnerProfile]);

    const isPending = useMemo(() => profileStatus === 'PENDING' || selfieStatus === 'PENDING', [profileStatus, selfieStatus]);
    const isApproved = useMemo(() => profileStatus === 'APPROVED' && selfieStatus === 'APPROVED', [profileStatus, selfieStatus]);
    const isRejected = useMemo(() => profileStatus === 'REJECTED' || selfieStatus === 'REJECTED', [profileStatus, selfieStatus]);

    const step1Done = useMemo(() => !!(postData?.fullName && postData?.email) || isPending, [postData?.fullName, postData?.email, isPending]);
    const step2Done = useMemo(() =>
        (partnerProfile?.idDocument?.status === 'APPROVED' || partnerProfile?.idDocument?.status === 'PENDING') ||
        (!!postData?.addharNumber && postData?.addharNumber?.length >= 12 && !!postData?.frontImage?.uri && !!postData?.backImage?.uri),
        [partnerProfile?.idDocument?.status, postData?.addharNumber, postData?.frontImage?.uri, postData?.backImage?.uri]);

    const step3Done = useMemo(() =>
        (partnerProfile?.selfie?.status === 'APPROVED' || partnerProfile?.selfie?.status === 'PENDING') ||
        (!!postData?.selfie?.uri),
        [partnerProfile?.selfie?.status, postData?.selfie?.uri]);

    const step2Status = useMemo(() => partnerProfile?.idDocument?.status, [partnerProfile]);
    const step3Status = useMemo(() => partnerProfile?.selfie?.status, [partnerProfile]);

    const progress = useMemo(() => [step1Done, step2Done, step3Done].filter(Boolean).length, [step1Done, step2Done, step3Done]);

    const handleSubmitData = useCallback(() => {
        // ✅ SILENT VALIDATION WITH AUTO-OPEN & VISIBLE ERRORS
        if (isPending || isApproved) return;

        let tempErrors = {};
        if (!postData?.fullName) tempErrors.fullName = "Full name is required *";
        if (!postData?.email) tempErrors.email = "Email address is required *";
        if (!postData?.vendorType || postData?.vendorType === 'NULL') tempErrors.vendorType = "Please select your business category *";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (postData?.email && !emailRegex.test(postData?.email)) {
            tempErrors.email = "Please enter a valid email address *";
        }

        if (!postData?.address) tempErrors.address = "Home address is required *";
        if (!postData?.pincode || String(postData.pincode).length < 6) tempErrors.pincode = "Enter 6-digit pincode *";

        if (Object.keys(tempErrors).length > 0) {
            setErrors(tempErrors);
            setActiveSection(1);
            return;
        }

        if (!postData?.addharNumber || postData?.addharNumber?.length < 12) {
            setErrors({ addharNumber: "Enter 12-digit Aadhar number *" });
            setActiveSection(2);
            return;
        }

        if (!getImageUri(postData?.frontImage) || !getImageUri(postData?.backImage)) {
            setErrors({ adharImage: "Both front & back images are required *" });
            setActiveSection(2);
            return;
        }

        if (!getImageUri(postData?.selfie)) {
            setErrors({ selfie: "Selfie verification is required *" });
            setActiveSection(3);
            return;
        }

        // ✅ STRICT LOCATION VALIDATION
        if (!postData?.address || !postData?.pincode || !postData?.latitude) {
            // console.log("⚠️ [Validation Error]: Location/Address missing!");
            RNToasty.Error({ title: "Please detect your current location first", position: 'bottom' });
            verifyLocationLive(); // Try to fetch it immediately
            return;
        }

        setLoadingIndicator(true);

        // ✅ SAFETY INJECTION: Force-inject ID and Latest Location (Ensuring Strings for numbers)
        const finalPayload = {
            ...postData,
            userId: postData.userId || authId || user?._id || partnerProfile?.userId?._id,
            address: String(postData.address || currentLocation?.address || partnerProfile?.address || ""),
            pincode: String(postData.pincode || currentLocation?.pinCode || partnerProfile?.pincode || ""),
            latitude: String(postData.latitude || currentLocation?.latitude || partnerProfile?.latitude || ""),
            longitude: String(postData.longitude || currentLocation?.longitude || partnerProfile?.longitude || ""),
            documents: postData.documents || null, // Align with Postman key
        };

        // console.log("🚀 [Submitting Profile Payload]:", finalPayload);

        // ✅ DECIDE: CREATE OR UPDATE based on REJECTED status
        const isRejectedStatus = partnerProfile?.idDocument?.status === 'REJECTED';

        if (partnerProfile?._id && isRejectedStatus) {
            // console.log("📝 [RE-SUBMITTING] Calling updatePartnerProfileThunk for ID:", partnerProfile._id);
            dispatch(updatePartnerProfileThunk({ partnerProfileId: partnerProfile._id, data: finalPayload }))
                .unwrap()
                .then(() => {
                    setLoadingIndicator(false);
                    setModalVisible(true);
                    setActiveSection(0);
                    dispatch(getPartnerProfileThunk()); // Refresh profile
                })
                .catch((err) => {
                    setLoadingIndicator(false);
                    // console.log("❌ [Update Error]:", err);
                    const errorMsg = (typeof err === 'string') ? err : (err?.message || "Update failed");
                    RNToasty.Error({ title: errorMsg, position: 'bottom' });
                });
        } else {
            // console.log("🆕 [NEW SUBMISSION] Calling createPartnerProfileThunk for User:", finalPayload.userId);
            dispatch(createPartnerProfileThunk({ userId: finalPayload.userId, data: finalPayload }))
                .unwrap()
                .then(() => {
                    setLoadingIndicator(false);
                    setModalVisible(true);
                    setActiveSection(0);
                    dispatch(getPartnerProfileThunk()); // Refresh profile
                })
                .catch((err) => {
                    setLoadingIndicator(false);
                    // console.log("❌ [Submission Error]:", err);
                    const errorMsg = (typeof err === 'string') ? err : (err?.message || "Submission failed");
                    RNToasty.Error({ title: errorMsg, position: 'bottom' });
                });
        }
    }, [isPending, isApproved, postData, getImageUri, verifyLocationLive, authId, user?._id, partnerProfile, currentLocation, dispatch]);

    const handleStep1Press = useCallback(async () => {
        const isOk = await verifyLocationLive();
        if (isPending) return; // ✅ LOCK IN PENDING
        if (isOk) setActiveSection(prev => prev === 1 ? 0 : 1);
    }, [verifyLocationLive, isPending]);

    const handleStep2Press = useCallback(async () => {
        const isOk = await verifyLocationLive();
        if (isPending) return; // ✅ LOCK IN PENDING
        // Only allow interaction if not approved (i.e. rejected or new)
        if (isOk && !isApproved) {
            setActiveSection(prev => prev === 2 ? 0 : 2);
        }
    }, [verifyLocationLive, isPending, isApproved]);

    const handleStep3Press = useCallback(async () => {
        const isOk = await verifyLocationLive();
        if (isPending) return; // ✅ LOCK IN PENDING
        if (isOk && !isApproved) setActiveSection(prev => prev === 3 ? 0 : 3);
    }, [verifyLocationLive, isPending, isApproved]);

    return (
        <View style={{ flex: 1, backgroundColor: themeMode.background }}>
            <AppStatusBar backgroundColor="transparent" translucent={true} barStyle={isDark ? 'light-content' : 'dark-content'} />
            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps='handled'
                contentContainerStyle={{ paddingBottom: 50, paddingHorizontal: 18, paddingTop: Platform.OS === 'ios' ? 45 : (StatusBar.currentHeight || 24) + 10 }}
                refreshControl={<RefreshControl refreshing={scrollRefresh} onRefresh={onRefresh} tintColor="#378ADD" />}
            >
                <View style={{ marginBottom: 4 }}>
                    <Text style={{ fontSize: 28, fontFamily: FONTS.bold, color: themeMode.textPrimary, letterSpacing: -0.5 }}>Verification</Text>
                    <Text style={{ fontSize: 13, fontFamily: FONTS.regular, color: themeMode.textSecondary, marginTop: 4 }}>Complete your profile to unlock all features</Text>
                    <ProgressBar progress={progress} activeSection={activeSection} isDark={isDark} />
                </View>

                {/* Step 1 */}
                <View style={{ backgroundColor: themeMode.surface || (isDark ? '#1C1C1E' : '#FFFFFF'), borderRadius: 16, borderWidth: 1, borderColor: activeSection === 1 ? '#378ADD' : themeMode.border, marginTop: 10, elevation: activeSection === 1 ? 4 : 0, overflow: 'hidden' }}>
                    <StepHeader
                        number="1" title="Basic information" subtitle="Name & email details"
                        onPress={handleStep1Press}
                        noBorder={true}
                        isDark={isDark}
                        themeMode={themeMode}
                    />
                    <Collapsible collapsed={activeSection !== 1}>
                        <View style={{ height: 1, backgroundColor: isDark ? '#333' : '#F0F0F0' }} />
                        <View style={{ paddingHorizontal: 16, paddingBottom: 20 }}>
                            <InputText label="Full name" placeholder="Full legal name" value={postData?.fullName} onChangeText={t => handleChange('fullName', t)} errorMsg={errors.fullName} editable={!isPending && !isApproved} labelStyle={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textPrimary, opacity: 0.8, marginTop: 16, marginBottom: 8 }} />
                            <InputText label="Email address" placeholder="email@example.com" value={postData?.email} onChangeText={t => handleChange('email', t)} errorMsg={errors.email} editable={!isPending && !isApproved} labelStyle={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textPrimary, opacity: 0.8, marginTop: 10, marginBottom: 8 }} />

                            {/* Converted: Partner Type Dropdown (ECOMMERCE vs SERVICE) */}
                            <Text style={{ fontSize: 13, fontFamily: FONTS.medium, color: (errors.businessType || errors.vendorType) ? '#ef4444' : themeMode.textPrimary, opacity: 0.8, marginTop: 10, marginBottom: 8 }}>Business Category *</Text>
                            <TouchableOpacity
                                onPress={() => { if (!isPending && !isApproved) setPartnerTypeModalVisible(true) }}
                                activeOpacity={0.7}
                                style={{
                                    height: 52, borderWidth: 1, borderRadius: 12,
                                    borderColor: errors.businessType ? '#ef4444' : (isDark ? '#333' : '#E5E5E5'),
                                    backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                                    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14
                                }}
                            >
                                <Text style={{ fontSize: 14, fontFamily: FONTS.medium, color: (postData?.vendorType && postData?.vendorType !== 'NULL') ? themeMode.textPrimary : themeMode.textMuted }}>
                                    {postData?.vendorType === 'ECOMMERCE' ? 'Product Vendor' : postData?.vendorType === 'SERVICE' ? 'Service Provider' : "Select Category"}
                                </Text>
                                <Image source={icons.downarrow} style={{ width: 14, height: 14, tintColor: themeMode.textMuted }} />
                            </TouchableOpacity>
                            {(errors.businessType || errors.vendorType) && <Text style={{ color: '#ef4444', fontSize: 11, marginTop: 4, marginLeft: 4 }}>{errors.businessType || errors.vendorType}</Text>}

                            {/* Added: Address and Pincode Fields for visibility */}
                            <InputText
                                label="Home Address"
                                placeholder="House no, Street, Landmark"
                                multiline
                                value={postData?.address}
                                onChangeText={t => handleChange('address', t)}
                                errorMsg={errors.address}
                                editable={!isPending && !isApproved}
                                labelStyle={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textPrimary, opacity: 0.8, marginTop: 10, marginBottom: 8 }}
                            />
                            <InputText
                                label="Pincode"
                                placeholder="6 Digit Pincode"
                                keyboardType="numeric"
                                allowDecimal={false}
                                maxLength={6}
                                value={String(postData?.pincode || '')}
                                onChangeText={t => handleChange('pincode', t)}
                                errorMsg={errors.pincode}
                                editable={!isPending && !isApproved}
                                labelStyle={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textPrimary, opacity: 0.8, marginTop: 10, marginBottom: 8 }}
                            />
                        </View>
                    </Collapsible>
                </View>

                {/* Step 2 */}
                <View style={{ backgroundColor: themeMode.surface || (isDark ? '#1C1C1E' : '#FFFFFF'), borderRadius: 16, borderWidth: 1, borderColor: activeSection === 2 ? '#378ADD' : themeMode.border, marginTop: 10, elevation: activeSection === 2 ? 4 : 0, overflow: 'hidden' }}>
                    <StepHeader
                        number="2" title="Identity documents"
                        statusText={step2Status}
                        statusType={step2Status}
                        isDone={step2Done}
                        isActive={activeSection === 2}
                        onPress={handleStep2Press}
                        noBorder={true}
                        isDark={isDark}
                        themeMode={themeMode}
                    />
                    <Collapsible collapsed={activeSection !== 2}>
                        <View style={{ height: 1, backgroundColor: isDark ? '#333' : '#F0F0F0' }} />
                        <View style={{ paddingVertical: 18 }}>
                            <Uploadcart
                                title="Aadhar card"
                                subTitle="Upload front & back clearly"
                                img={images.aadhar}
                                frontImagePress={() => { if (!isPending && !isApproved) { setImageBottomSheet(true); setImageName('front'); setImageTitle('Aadhar Front'); } }}
                                frontImageCrossPress={() => handleChange('frontImage', null)}
                                frontImage={getImageUri(postData?.frontImage)}
                                backImagePress={() => { if (!isPending && !isApproved) { setImageBottomSheet(true); setImageName('back'); setImageTitle('Aadhar Back'); } }}
                                backImage={getImageUri(postData?.backImage)}
                                backImageCrossPress={() => handleChange('backImage', null)}
                                value={postData?.addharNumber}
                                onChangeText={t => handleChange('addharNumber', t)}
                                adharNoError={errors.addharNumber}
                                adharIamgeError={errors.adharImage}
                                isCollapsed={false}
                                onPress={() => { }}
                                status={step2Status}
                                disabled={isPending || isApproved}
                            />
                        </View>
                    </Collapsible>
                </View>

                {/* Step 3 */}
                <View style={{ backgroundColor: themeMode.surface || (isDark ? '#1C1C1E' : '#FFFFFF'), borderRadius: 16, borderWidth: 1, borderColor: step3Done ? '#1D9E75' : activeSection === 3 ? '#378ADD' : themeMode.border, marginTop: 10, elevation: activeSection === 3 ? 4 : 0, overflow: 'hidden' }}>
                    <StepHeader
                        number="3" title="Selfie verification"
                        statusText={step3Status} statusType={step3Status}
                        isDone={step3Done} isActive={activeSection === 3}
                        onPress={handleStep3Press}
                        noBorder={true}
                        isDark={isDark}
                        themeMode={themeMode}
                    />
                    <Collapsible collapsed={activeSection !== 3}>
                        <View style={{ height: 1, backgroundColor: isDark ? '#333' : '#F0F0F0' }} />
                        <View style={[styles.selfieCollapseBody, { borderWidth: 0, marginTop: 0 }]}>
                            <View style={{ marginVertical: 35 }}>
                                {postData?.selfie ? (
                                    <View style={styles.selfiePreviewWrap}>
                                        <View style={[styles.selfieImgBorder, { borderColor: step3Done ? '#1D9E75' : '#378ADD' }]}>
                                            <Image source={{ uri: getImageUri(postData?.selfie) }} style={styles.selfieImg} />
                                        </View>
                                        <TouchableOpacity style={styles.selfieRemoveBtn} onPress={() => handleChange('selfie', null)} disabled={isPending || isApproved}>
                                            <Image source={icons.cross} style={styles.selfieRemoveIcon} />
                                        </TouchableOpacity>
                                    </View>
                                ) : (
                                    <View style={[styles.selfieHeroCircle, { backgroundColor: isDark ? '#1A3D2A' : '#EAF3DE', borderColor: step3Done ? '#1D9E75' : '#378ADD', marginVertical: 0 }]}>
                                        {step3Done ? <Text style={{ fontSize: 32, color: '#1D9E75' }}>✓</Text> : <Image source={images.selfie} style={[styles.selfieHeroIcon, { tintColor: '#378ADD' }]} resizeMode="contain" />}
                                    </View>
                                )}
                            </View>
                            <TouchableOpacity onPress={Pickercamera} disabled={isPending || isApproved} style={[styles.selfieActionBtn, { borderColor: isDark ? '#444' : '#C2C2C2' }]}>
                                <Image source={icons.camera} style={styles.selfieActionIcon} />
                                <Text style={styles.selfieActionText}>Take verification selfie</Text>
                            </TouchableOpacity>
                            {errors.selfie && <Text style={{ color: '#ef3b3b', fontSize: 13, fontFamily: FONTS.medium, marginTop: 12, textAlign: 'center' }}>{errors.selfie}</Text>}
                        </View>
                    </Collapsible>
                </View>

                <Cartbtn
                    text={isPending ? "Documentation Under Review" : isApproved ? "Verification Completed" : isRejected ? "Re-submit documents" : "Submit documents"}
                    btnstyle={{
                        marginTop: 28, height: 56, borderRadius: 16,
                        backgroundColor: isApproved ? '#1D9E75' : isRejected ? '#E11D48' : isPending ? (isDark ? '#2A2A2A' : '#E5E5E5') : '#185FA5',
                    }}
                    onPress={handleSubmitData}
                    loadingIndicator={loadingIndicator}
                />
            </ScrollView>

            {/* Success Modal */}
            <Modal isVisible={isModalVisible} backdropOpacity={0.65} animationIn="zoomIn" animationOut="zoomOut">
                <View style={{ backgroundColor: themeMode.surface || (isDark ? '#1C1C1E' : '#FFF'), padding: 32, borderRadius: 24, alignItems: 'center', borderWidth: 1, borderColor: isDark ? '#2A2A2A' : '#EEE' }}>
                    <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: isDark ? '#1A3D2A' : '#EAF3DE', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
                        <Image source={images.celeb} style={{ width: 44, height: 44 }} />
                    </View>
                    <Text style={{ fontSize: 20, fontFamily: FONTS.bold, color: themeMode.textPrimary }}>Submitted!</Text>
                    <Text style={{ fontSize: 13, fontFamily: FONTS.regular, color: themeMode.textSecondary, textAlign: 'center', marginTop: 8, marginBottom: 24, lineHeight: 20 }}>Your application is under review.{'\n'}We'll notify you once it's verified.</Text>
                    <Cartbtn text="Check status" btnstyle={{ width: '100%', height: 52, borderRadius: 14 }} onPress={() => { setModalVisible(false); onRefresh(); }} />
                </View>
            </Modal>

            {/* Image Picker */}
            <BottomSheet visible={imageBottomSheet} onBackButtonPress={() => setImageBottomSheet(false)} onBackdropPress={() => setImageBottomSheet(false)}>
                <View style={{ backgroundColor: themeMode.background || (isDark ? '#1C1C1E' : '#FFF'), paddingBottom: 36, borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden' }}>
                    <View style={{ paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: isDark ? '#333' : '#F0F0F0', alignItems: 'center' }}>
                        <Text style={{ fontSize: 16, fontFamily: FONTS.bold, color: themeMode.textPrimary }}>Upload {imageTitle || 'Photo'}</Text>
                    </View>
                    <View style={{ paddingVertical: 24, paddingHorizontal: 30, flexDirection: 'row', justifyContent: 'space-around' }}>
                        {[{ label: 'Gallery', icon: icons.gallery1, type: 'gallery' }, { label: 'Camera', icon: icons.camera2, type: 'camera' }].map(({ label, icon, type }) => (
                            <TouchableOpacity key={type} style={{ alignItems: 'center' }} onPress={() => { setImageBottomSheet(false); ImagePick(imageName, type); }}>
                                <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: isDark ? '#0D2A44' : '#E6F1FB', justifyContent: 'center', alignItems: 'center', marginBottom: 10 }}>
                                    <Image source={icon} style={{ width: 28, height: 28, }} />
                                </View>
                                <Text style={{ fontSize: 13, fontFamily: FONTS.semiBold, color: themeMode.textPrimary }}>{label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </BottomSheet>

            {/* Partner Type Dropdown Modal */}
            <Modal isVisible={partnerTypeModalVisible} onBackdropPress={() => setPartnerTypeModalVisible(false)} onBackButtonPress={() => setPartnerTypeModalVisible(false)} backdropOpacity={0.4}>
                <View style={{ backgroundColor: themeMode.surface || (isDark ? '#1C1C1E' : '#FFF'), borderRadius: 20, overflow: 'hidden' }}>
                    <View style={{ paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: isDark ? '#333' : '#F0F0F0', alignItems: 'center' }}>
                        <Text style={{ fontSize: 16, fontFamily: FONTS.bold, color: themeMode.textPrimary }}>Select Partner Type</Text>
                    </View>
                    {[{ label: 'Product Vendor', value: 'ECOMMERCE' }, { label: 'Service Provider', value: 'SERVICE' }].map((item, idx) => (
                        <TouchableOpacity
                            key={idx}
                            onPress={() => {
                                setPostData(prev => ({ ...prev, vendorType: item.value, businessType: item.label }));
                                setPartnerTypeModalVisible(false);
                                // Clear error
                                setErrors(prev => ({ ...prev, vendorType: undefined, businessType: undefined }));
                            }}
                            style={{ paddingVertical: 18, borderBottomWidth: idx === 1 ? 0 : 1, borderBottomColor: isDark ? '#333' : '#F0F0F0', paddingHorizontal: 20 }}
                        >
                            <Text style={{ fontSize: 15, fontFamily: FONTS.semiBold, color: postData?.vendorType === item.value ? '#378ADD' : themeMode.textPrimary }}>{item.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </Modal>

            <LocationModal
                isVisible={locationModalVisible}
                onPermissionGranted={() => {
                    setHasLocationPermission(true);
                    setLocationModalVisible(false);
                    // Refresh location data automatically after granting
                    dispatch(getCurrentLocationAction());
                }}
            />
        </View>
    )
}

export default Completeprofile;
