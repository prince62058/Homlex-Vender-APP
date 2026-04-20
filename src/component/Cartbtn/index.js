import { StyleSheet, Text, View, Dimensions, TouchableOpacity, ActivityIndicator, useColorScheme } from 'react-native'
const { height, width } = Dimensions.get("window")
import React from 'react'
import { COLORS, FONTS, SIZES, Theme } from '../../constants'

const Cartbtn = ({ text, btnstyle, textstyle, onPress, loadingIndicator, disabled }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    return (
        <TouchableOpacity onPress={onPress}
            disabled={disabled}
            activeOpacity={0.7}
            style={{ width: '100%', alignItems: 'center' }}
        >
            <View style={[
                styles.mainbox,
                {
                    backgroundColor: disabled ? themeMode.border : themeMode.primary,
                    elevation: disabled ? 0 : 3,
                    shadowOpacity: disabled ? 0 : 0.1,
                },
                btnstyle
            ]}>
                {loadingIndicator && (
                    <ActivityIndicator 
                        size={20} 
                        color={COLORS.white} 
                        style={{ marginRight: 10 }} 
                    />
                )}
                <Text style={[
                    styles.textbtn,
                    { color: disabled ? themeMode.textMuted : COLORS.white },
                    textstyle
                ]}>
                    {text}
                </Text>
            </View>
        </TouchableOpacity>
    )
}
export default Cartbtn
const styles = StyleSheet.create({
    mainbox: {
        width: width * 0.90, // Keeping this strict so it looks identical across all screens
        borderRadius: 14,
        height: 55,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 3,
    },
    textbtn: {
        fontSize: 16,
        fontFamily: FONTS.semiBold,
        letterSpacing: 0.3,
    }
})