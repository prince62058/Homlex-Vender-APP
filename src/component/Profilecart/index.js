import { StyleSheet, Text, View, Dimensions, Image, TouchableOpacity, useColorScheme } from 'react-native'
const { height, width } = Dimensions.get("window")
import React from 'react'
import { COLORS, FONTS, SIZES, Theme } from '../../constants'
import Icons from '../Icons';

const Profilecart = ({ text, img, onPress, icon, textstyle, leftIcon }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
            <View style={[styles.mainbox, { backgroundColor: isDark ? themeMode.card : themeMode.surface }]}>
                <View style={styles.leftSection}>
                    <View style={[styles.iconContainer, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }]}>
                        {leftIcon ?
                            <Icons name={leftIcon} color={isDark ? COLORS.primary : COLORS.secondary} size={22} />
                            :
                            <Image source={img} style={[styles.downloadimg, { tintColor: isDark ? COLORS.primary : COLORS.secondary }]} />
                        }
                    </View>
                    <Text style={[styles.text, { color: themeMode.textPrimary }, textstyle]}>
                        {text}
                    </Text>
                </View>
                
                {icon &&
                    <Image source={icon} style={[styles.arrowimg, { tintColor: themeMode.textMuted }]} />
                }
            </View>
        </TouchableOpacity>
    )
}

export default Profilecart

const styles = StyleSheet.create({
    mainbox: {
        flexDirection: 'row',
        width: width * 0.92,
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 16,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 6,
        alignSelf: 'center',
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    text: {
        fontSize: 15,
        fontFamily: FONTS.medium,
        letterSpacing: 0.3,
    },
    downloadimg: {
        height: 24,
        width: 24,
        resizeMode: 'contain',
    },
    arrowimg: {
        height: 16,
        width: 16,
        resizeMode: 'contain',
    }
})