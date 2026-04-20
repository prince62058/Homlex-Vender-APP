import { StyleSheet, Text, View, Dimensions, TouchableOpacity, useColorScheme } from 'react-native'
const { height, width } = Dimensions.get("window")
import React from 'react'
import { COLORS, FONTS, SIZES, Theme } from '../../constants'
import CircularProgress from 'react-native-circular-progress-indicator';

const Ordercart = ({ title, count, value, bgc, onPress }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    // Use the value prop directly, default to 0 if not provided
    const finalValue = (value !== undefined && value !== null) ? Number(value) : 0;

    return (
        <TouchableOpacity
            style={[
                styles.mainbox,
                {
                    backgroundColor: isDark ? 'rgba(22, 35, 45, 0.8)' : (bgc?.backgroundColor || themeMode.card),
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : (bgc?.borderColor || 'rgba(0,0,0,0.05)'),
                    shadowColor: themeMode.shadow,
                }
            ]}
            activeOpacity={0.7}
            onPress={onPress}
        >
            <View style={styles.contentContainer}>
                {/* TOP: Status Title */}
                <Text
                    style={[styles.ordertext, { color: themeMode.textSecondary }]}
                    numberOfLines={1}
                >
                    {title}
                </Text>

                {/* MIDDLE: Primary Statistic (CENTERED) */}
                <View style={styles.middleSection}>
                    <Text
                        style={[styles.ordercount, { color: themeMode.textPrimary }]}
                        numberOfLines={1}
                        adjustsFontSizeToFit={true}
                        minimumFontScale={0.6}
                    >
                        {count || 0}
                    </Text>
                </View>

                {/* BOTTOM: Progress Visualization */}
                <View style={styles.bottomRow}>
                    <View style={styles.progressWrapper}>
                        <CircularProgress
                            key={`stat_circle_${finalValue}_${isDark}`}
                            value={finalValue}
                            radius={18} // 🔒 REDUCED RADIUS FOR STABILITY
                            duration={1000}
                            showProgressValue={true}
                            progressValueColor={themeMode.textPrimary}
                            progressValueStyle={{
                                fontSize: 9,
                                fontFamily: FONTS.bold,
                            }}
                            maxValue={100}
                            activeStrokeColor={bgc?.borderColor || COLORS.primary}
                            inActiveStrokeColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
                            activeStrokeWidth={3}
                            inActiveStrokeWidth={3}
                            valueSuffix={'%'}
                        />
                    </View>
                    <View style={[styles.miniIndicator, { backgroundColor: bgc?.borderColor || COLORS.primary }]} />
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default Ordercart

const styles = StyleSheet.create({
    mainbox: {
        width: '48%',
        borderRadius: 24,
        marginTop: 10,
        marginBottom: 5,
        overflow: 'hidden',
        borderWidth: 1, // 🔒 CLEANER BORDER
        elevation: 1, // 🪄 FLAT DESIGN
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    contentContainer: {
        paddingVertical: 14, // 🔒 REMOVED FIXED HEIGHT, USING PADDING INSTEAD
        paddingHorizontal: 12,
        justifyContent: 'space-between',
        height: 145, // 🔒 ADDED A REASONABLE FIXED HEIGHT THAT FITS ALL CONTENT
    },
    middleSection: {
        flex: 1, // 🔒 ALLOWS IT TO OCCUPY AVAILABLE SPACE
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    ordertext: {
        fontSize: 10,
        fontFamily: FONTS.semiBold,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        opacity: 0.8,
    },
    ordercount: {
        fontSize: 30, // 🔒 REDUCED FROM 34 FOR BETTER STABILITY
        fontFamily: FONTS.bold,
        textAlign: 'center',
        includeFontPadding: false,
        lineHeight: 34, // 🔒 ADDED TO PREVENT VERTICAL CLIPPING
        width: '100%', // 🔒 ENSURES adjustsFontSizeToFit HAS A BOUNDARY
    },
    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 6,
    },
    progressWrapper: {
        // Just a wrapper for positioning
    },
    miniIndicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        opacity: 0.8,
    }
})