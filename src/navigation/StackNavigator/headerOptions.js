import React from 'react'
import { Image, TouchableOpacity, useColorScheme, Platform, StatusBar } from 'react-native'
import { COLORS, FONTS, icons, Theme } from '../../constants';
import styles from './styles';

/**
 * Returns a shared screenOptions object for Stack.Navigator headers.
 * Centralizes the repeated headerTitleStyle + headerLeft across all 11 Stack screens.
 *
 * Usage in StackNavigator:
 *   import { makeHeaderOptions } from './headerOptions';
 *   ...
 *   options={makeHeaderOptions('Screen Title', navigation, themeMode, isDark)}
 */
export const makeHeaderOptions = (title, navigation, themeMode) => ({
    headerShown: true,
    title,
    headerTitleAlign: 'center',
    headerStatusBarHeight: Platform.OS === 'android' ? StatusBar.currentHeight : undefined,
    headerStyle: {
        backgroundColor: themeMode.background,
        elevation: 0, 
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: themeMode.border,
    },
    headerTitleStyle: {
        fontSize: 18,
        color: themeMode.textPrimary,
        fontFamily: FONTS.black,
        letterSpacing: 0.5,
    },
    headerTitleContainerStyle: {
        paddingBottom: 10, // Slight adjustment for balance
    },
    headerLeft: () => (
        <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={{ padding: 10, marginLeft: 5 }}
        >
            <Image source={icons.back} style={[styles.backimg, { tintColor: themeMode.textPrimary }]} />
        </TouchableOpacity>
    ),
});
