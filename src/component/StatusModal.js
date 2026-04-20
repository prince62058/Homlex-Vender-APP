import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import Modal from 'react-native-modal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS, Theme } from '../constants';
import { useTheme } from '../utils/useTheme';

const StatusModal = ({ 
    isVisible, 
    type = 'success', // 'success' | 'error'
    title, 
    message, 
    onClose 
}) => {
    const { isDark, themeMode } = useTheme();

    const isSuccess = type === 'success';
    const iconName = isSuccess ? 'checkmark-circle' : 'alert-circle';
    const iconColor = isSuccess ? '#22c55e' : '#ef4444';

    return (
        <Modal
            isVisible={isVisible}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            useNativeDriver
            animationIn="zoomIn"
            animationOut="zoomOut"
            backdropOpacity={0.6}
        >
            <View style={[styles.container, { backgroundColor: themeMode.card }]}>
                <View style={[styles.iconContainer, { backgroundColor: isSuccess ? '#f0fdf4' : '#fef2f2' }]}>
                    <Ionicons name={iconName} size={60} color={iconColor} />
                </View>
                
                <Text style={[styles.title, { color: themeMode.textPrimary }]}>
                    {title || (isSuccess ? 'Success!' : 'System Error')}
                </Text>
                
                <Text style={[styles.message, { color: themeMode.textSecondary }]}>
                    {message}
                </Text>

                <TouchableOpacity 
                    activeOpacity={0.8}
                    onPress={onClose}
                    style={[styles.btn, { backgroundColor: iconColor }]}
                >
                    <Text style={styles.btnText}>CONTINUE</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        marginHorizontal: 10,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontFamily: FONTS.bold,
        marginBottom: 10,
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        fontFamily: FONTS.medium,
        textAlign: 'center',
        marginBottom: 25,
        lineHeight: 22,
    },
    btn: {
        width: '100%',
        height: 52,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    btnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: FONTS.bold,
        letterSpacing: 0.5,
    }
});

export default StatusModal;
