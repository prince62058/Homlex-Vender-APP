import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS } from '../../constants';
import { useTheme } from '../../utils/useTheme';
import AppStatusBar from '../AppStatusBar';

const AppHeader = ({ title, showBack = true, onBackPress, rightComponent }) => {
    const navigation = useNavigation();
    const { isDark, themeMode } = useTheme();

    const handleBack = () => {
        if (onBackPress) {
            onBackPress();
        } else if (navigation.canGoBack()) {
            navigation.goBack();
        }
    };

    return (
        <View style={[styles.wrapper, { backgroundColor: themeMode.background }]}>
            <AppStatusBar translucent={true} backgroundColor="transparent" />
            
            {/* Safe Area Spacer for Android Translucent Status Bar */}
            {Platform.OS === 'android' && <View style={{ height: StatusBar.currentHeight }} />}

            <View style={styles.header}>
                <View style={styles.leftContainer}>
                    {showBack && (
                        <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                            <Ionicons name="arrow-back" size={24} color={themeMode.textPrimary} />
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.titleContainer}>
                    <Text style={[styles.headerTitle, { color: themeMode.textPrimary }]} numberOfLines={1}>
                        {title}
                    </Text>
                </View>

                <View style={styles.rightContainer}>
                    {rightComponent ? rightComponent : <View style={{ width: 40 }} />}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        elevation: 0,
        zIndex: 100,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        height: 60, // Standard height after status bar
    },
    leftContainer: {
        width: 40,
        alignItems: 'flex-start',
    },
    titleContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    rightContainer: {
        width: 40,
        alignItems: 'flex-end',
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: FONTS.bold,
        textAlign: 'center',
    },
});

export default AppHeader;
