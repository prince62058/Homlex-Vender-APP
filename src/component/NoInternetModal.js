import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import NetInfo from '@react-native-community/netinfo';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, FONTS } from '../constants/theme';

const NoInternetModal = () => {
    const [isConnected, setIsConnected] = useState(true);

    useEffect(() => {
        // Initial check
        NetInfo.fetch().then(state => {
            setIsConnected(state.isConnected);
        });

        // Subscribe to network state changes
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsConnected(state.isConnected);
        });

        return () => {
            unsubscribe();
        };
    }, []);

    const onRetry = () => {
        NetInfo.fetch().then(state => {
            setIsConnected(state.isConnected);
        });
    };

    return (
        <Modal
            isVisible={!isConnected}
            animationIn="slideInUp"
            animationOut="slideOutDown"
            style={styles.modal}
            backdropOpacity={0.6}
            useNativeDriver={true}
        >
            <View style={styles.container}>
                <View style={styles.iconContainer}>
                    <Icon name="wifi-off" size={70} color={COLORS.danger} />
                </View>
                <Text style={styles.title}>No Internet Connection</Text>
                <Text style={styles.subtitle}>
                    It looks like you're offline. Please check your internet settings and try again to continue using the app.
                </Text>
                <TouchableOpacity 
                    activeOpacity={0.8}
                    style={styles.button}
                    onPress={onRetry}
                >
                    <Text style={styles.buttonText}>Try Again</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: COLORS.white,
        paddingHorizontal: SIZES.padding,
        paddingTop: 40,
        paddingBottom: 50,
        borderTopLeftRadius: SIZES.radius * 2.5,
        borderTopRightRadius: SIZES.radius * 2.5,
        alignItems: 'center',
        elevation: 10,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: COLORS.dangerLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25,
    },
    title: {
        ...FONTS.h2,
        color: COLORS.textPrimary,
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        ...FONTS.body3,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 35,
        lineHeight: 22,
    },
    button: {
        backgroundColor: COLORS.primary,
        paddingVertical: 16,
        borderRadius: SIZES.radius,
        width: '100%',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonText: {
        ...FONTS.h3,
        color: COLORS.white,
    },
});

export default NoInternetModal;
