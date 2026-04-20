import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, Image, PermissionsAndroid, ActivityIndicator, Alert, Linking, Pressable, useColorScheme } from 'react-native'
import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import styles from './styles'
import { COLORS, FONTS, SIZES, icons, Theme } from '../constants'
import DrawerNavigator from '../navigation/DrawerNavigator';
import Signin from '../screens/Signin';
import Varification from '../screens/Varification';
import Completeprofile from '../screens/Completeprofile';
import { useDispatch, useSelector } from 'react-redux';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoder-reborn';
import { getSecureItem, setSecureItem, deleteSecureItem } from '../redux/homelyx/services/storage/keychain'
import { logout, setToken, setId, getPartnerProfileThunk } from '../redux/homelyx/slices/auth/authSlice'
import { clearTokenCache, setTokenCache } from '../redux/homelyx/services/api'
import { CURRENT_LOCATION } from '../redux/types';
import Modal from 'react-native-modal'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import { checkInAppUpdate } from '../utils/checkInAppUpdate';
import RNBootSplash from 'react-native-bootsplash';

const Stack = createStackNavigator();

const Root = () => {
    const dispatch = useDispatch()
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const [isLoading, setIsLoading] = useState(true);

    // ✅ READ FROM MODERN REDUX TOOLKIT STATE
    const token = useSelector(state => state.homelyx_auth?.token)
    const id = useSelector(state => state.homelyx_auth?.id)
    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile)

    useEffect(() => {
        const bootstrapAsync = async () => {
            try {
                // console.log("🎬 [Root] Bootstrapping Session...");
                const resToken = await getSecureItem({ service: "ACCESS_TOKEN" });
                const resId = await getSecureItem({ service: "USER_ID" });

                if (resToken?.value) {
                    dispatch(setToken(resToken.value));
                    setTokenCache(resToken.value);
                } else {
                    dispatch(setToken(null));
                    clearTokenCache();
                }

                if (resId?.value) {
                    dispatch(setId(resId.value));
                } else {
                    dispatch(setId(null));
                }
            } catch (e) {
                // console.log("❌ [Root] Bootstrap Error:", e);
            } finally {
                setIsLoading(false);
                try {
                    RNBootSplash.hide({ fade: true });
                } catch (err) { }
            }
        };
        bootstrapAsync();
        checkInAppUpdate("FORCE_UPDATE")
    }, [dispatch]);

    useEffect(() => {
        if (token && id) {
            // console.log("📡 [Root] Token/ID Verified. Token:", !!token, "ID:", id);
            dispatch(getPartnerProfileThunk());
        } else {
            // console.log("⚠️ [Root] Missing Session:", { token: !!token, id });
        }
    }, [token, id, dispatch]);

    if (isLoading) {
        return null; // Or a simple spinner
    }

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
            }}
        >
            {token ? (
                partnerProfile?.idDocument?.status === 'APPROVED' ? (
                    <Stack.Screen name="AppStack" component={DrawerNavigator} />
                ) : (
                    <Stack.Screen name="Completeprofile" component={Completeprofile} />
                )
            ) : (
                <>
                    <Stack.Screen name="Signin" component={Signin} />
                    <Stack.Screen name="Varification" component={Varification} />
                </>
            )}
        </Stack.Navigator>
    )
}

export default Root;