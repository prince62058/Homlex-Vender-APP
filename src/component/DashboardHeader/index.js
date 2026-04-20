import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { http2 } from '../../services/api';
import { images } from '../../constants';
import { useTheme } from '../../utils/useTheme';
import styles from './styles';

const DashboardHeader = ({ customColors }) => {
    const navigation = useNavigation();
    const { isDark } = useTheme();

    const userData = useSelector(state => state.auth?.userData || state.homelyx_auth?.user);
    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile);
    const currentLocation = useSelector(state => state.location?.currentLocation);

    const displayLocation = (() => {
        if (currentLocation?.city) return currentLocation.city;
        if (partnerProfile?.city) return partnerProfile.city;
        const addressData = currentLocation?.address || partnerProfile?.address;
        if (addressData) {
            const parts = addressData.split(',').map(s => s.trim());
            const validPart = parts.find(p => p.length > 2 && isNaN(p));
            return validPart || parts[0];
        }
        return 'Detecting Location';
    })();

    const profileImageSource = partnerProfile?.selfie?.image
        ? { uri: http2 + partnerProfile.selfie.image }
        : userData?.image
            ? { uri: http2 + userData?.image }
            : userData?.profile_picture
                ? { uri: userData.profile_picture }
                : images.profileimg;

    const profileName = partnerProfile?.fullName || partnerProfile?.name || userData?.fullName || userData?.name || 'Partner';

    const gradientColors = customColors || (isDark ? ['#1e40af', '#0f172a'] : ['#1978BD', '#4DA3E3']);

    return (
        <LinearGradient
            colors={gradientColors}
            style={styles.slimHeader}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
        >
            <View style={styles.headerTop}>
                <View style={styles.userInfoWrapper}>
                    <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.profileImageWrapper}>
                        <Image
                            source={profileImageSource}
                            style={styles.profileImagePremium}
                        />
                        <View style={styles.activeStatusDot} />
                    </TouchableOpacity>
                    <View style={styles.userNameWrapper}>
                        <Text style={styles.greetingTextSlim}>Hello,</Text>
                        <Text style={styles.userNameTextSlim} numberOfLines={1}>
                            {profileName}
                        </Text>
                    </View>
                </View>
                <View style={styles.headerRightActions}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Notifications')}
                        style={styles.notificationIconBadge}
                    >
                        <Ionicons name="notifications-outline" size={20} color="#FFF" />
                        <View style={styles.activeNotificationDot} />
                    </TouchableOpacity>

                    {/* <TouchableOpacity style={styles.locationBadgePremium}>
                        <Ionicons name="location" size={10} color="#FFF" />
                        <Text style={styles.locationTextSlim} numberOfLines={1}>
                            {displayLocation}
                        </Text>
                    </TouchableOpacity> */}
                </View>
            </View>
        </LinearGradient>
    );
};

export default DashboardHeader;
