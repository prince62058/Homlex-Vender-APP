import React from 'react';
import { View, useColorScheme } from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';
import { Theme } from '../../constants';

const CustomModal = ({ isVisible, onBackdropPress, onBackButtonPress, children, modalStyle, containerStyle }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    return (
        <Modal
            isVisible={isVisible}
            backdropOpacity={0.5}
            animationIn="zoomIn"
            animationOut="zoomOut"
            useNativeDriver={true}
            hideModalContentWhileAnimating={true}
            onBackdropPress={onBackdropPress}
            onBackButtonPress={onBackButtonPress}
            style={[styles.modal, modalStyle]}
        >
            <View style={[styles.container, { backgroundColor: themeMode.card }, containerStyle]}>
                {children}
            </View>
        </Modal>
    );
};

export default CustomModal;
