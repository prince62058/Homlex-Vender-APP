import React, { useState, useEffect } from 'react';
import { View, Text, Image, Platform, useColorScheme, AppState, Linking, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import styles from './styles';
import { COLORS, icons, Theme, FONTS } from '../../constants';
import Cartbtn from '../Cartbtn';
import { useDispatch } from 'react-redux';
import { getCurrentLocationAction } from '../../redux/actions/locationAction';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LOCATION_PERMISSIONS = Platform.OS === 'ios'
    ? [PERMISSIONS.IOS.LOCATION_WHEN_IN_USE]
    : [PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION, PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION];

const LocationModal = ({ isVisible, onPermissionGranted }) => {
    const dispatch = useDispatch();
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const [loading, setLoading] = useState(false);
    const [isBlocked, setIsBlocked] = useState(false);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            if (isVisible && nextAppState === 'active') {
                checkCurrentStatus();
            }
        });

        if (isVisible) {
            checkCurrentStatus();
        }

        return () => {
            subscription.remove();
        };
    }, [isVisible]);

    const checkCurrentStatus = async () => {
        try {
            const statuses = await Promise.all(LOCATION_PERMISSIONS.map(p => check(p)));
            const allGranted = statuses.every(s => s === RESULTS.GRANTED);
            const anyBlocked = statuses.includes(RESULTS.BLOCKED);

            if (allGranted) {
                onPermissionGranted();
            } else {
                setIsBlocked(anyBlocked);
            }
        } catch (error) {
            // console.log("❌ [LocationModal] Check Error:", error);
        }
    };

    const handleOpenSettings = async () => {
        try {
            await Linking.openSettings();
        } catch (err) {
            // console.warn("❌ Cannot open settings:", err);
        }
    };

    const handleAction = async () => {
        if (isBlocked) {
            handleOpenSettings();
            return;
        }

        setLoading(true);
        try {
            const results = await Promise.all(LOCATION_PERMISSIONS.map(p => request(p)));
            const allGranted = results.every(r => r === RESULTS.GRANTED);
            const anyBlocked = results.includes(RESULTS.BLOCKED);

            if (allGranted) {
                await dispatch(getCurrentLocationAction());
                onPermissionGranted();
            } else {
                setIsBlocked(anyBlocked);
            }
        } catch (error) {
            // console.log("❌ [LocationModal] Permission Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            isVisible={isVisible}
            backdropOpacity={1}
            animationIn="zoomIn"
            animationOut="zoomOut"
            backdropColor={isDark ? '#000000' : '#FFFFFF'} // Set backdrop same as background theme
            style={styles.modalContainer}
            onBackdropPress={() => {}}
            onBackButtonPress={() => {}}
        >
            <View style={[styles.card, { 
                backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF', 
                borderWidth: isDark ? 1 : 0, 
                borderColor: '#2A2A2A' 
            }]}>
                <View style={styles.imageContainer}>
                    <View style={[styles.iconCircle, { backgroundColor: isDark ? 'rgba(93, 202, 165, 0.15)' : 'rgba(25, 120, 189, 0.1)' }]}>
                        <Icon 
                            name="map-marker-radius" 
                            size={50} 
                            color={isDark ? '#5DCAA5' : COLORS.primary} 
                        />
                    </View>
                </View>

                <View style={styles.textContainer}>
                    <Text style={[styles.title, { color: themeMode.textPrimary }]}>
                        {isBlocked ? "Settings Access Required" : "Location Permission"}
                    </Text>
                    <Text style={[styles.description, { color: themeMode.textSecondary }]}>
                        {isBlocked 
                            ? "Location access is required for verification. Please enable it manually in app settings to proceed." 
                            : "To complete your documentation verification, we need to capture your current GPS location and address."
                        }
                    </Text>
                    
                    {isBlocked && (
                        <Text style={styles.blockedText}>
                            App Settings → Permissions → Location → Allow
                        </Text>
                    )}
                </View>

                <Cartbtn 
                    text={isBlocked ? "Open App Settings" : "Allow Access"} 
                    onPress={handleAction}
                    loadingIndicator={loading}
                    btnstyle={[styles.button, { 
                        backgroundColor: isBlocked ? COLORS.danger : COLORS.primary,
                        marginBottom: 16
                    }]}
                />

                <TouchableOpacity 
                    onPress={handleOpenSettings} 
                    style={styles.settingsLink}
                >
                    <Text style={[styles.settingsLinkText, { color: COLORS.primary }]}>
                        Already denied? Go to Settings
                    </Text>
                </TouchableOpacity>

                <View style={[styles.footerContainer, { borderTopColor: isDark ? '#2A2A2A' : 'rgba(0,0,0,0.05)' }]}>
                    <Text style={styles.footerText}>
                        Your location is required for legal profile verification.
                    </Text>
                </View>
            </View>
        </Modal>
    );
};

export default LocationModal;
