import {
    StyleSheet, Text, View, Dimensions, TextInput,
    Image, TouchableOpacity, useColorScheme
} from 'react-native'
import React from 'react'
import Collapsible from 'react-native-collapsible';
import { COLORS, FONTS, SIZES, Theme, icons, images } from '../../constants'
import InputText from '../InputText'

const { height, width } = Dimensions.get('window');

const Uploadcart = ({
    title, subTitle, img, disabled, frontImage, status,
    backImage, isCollapsed, value, onChangeText,
    frontImagePress, backImagePress,
    frontImageCrossPress, backImageCrossPress,
    adharNoError, adharIamgeError, onPress
}) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const statusColor =
        status === 'APPROVED' ? '#3B6D11' :
            status === 'REJECTED' ? '#A32D2D' :
                '#854F0B';

    return (
        <View style={styles.body}>
            {/* Aadhar number input using custom component */}
            <InputText
                value={value}
                onChangeText={onChangeText}
                label={"Aadhar card number"}
                placeholder={"Enter 12 digit Aadhar number"}
                keyboardType={'number-pad'}
                allowDecimal={false}
                maxLength={12}
                errorMsg={adharNoError}
                editable={!disabled}
            />

            <View style={{ height: 20 }} />

            {/* Upload row */}
            <Text style={[styles.fieldLabel, { color: themeMode.textPrimary, opacity: 0.8, marginTop: 14 }]}>Upload Aadhar card</Text>
            <View style={styles.uploadRow}>

                {/* Front image */}
                {frontImage ? (
                    <View style={styles.imageWrap}>
                        <Image source={{ uri: frontImage }} style={styles.uploadedImg} resizeMode="cover" />
                        <TouchableOpacity style={styles.removeBtnWrap} onPress={frontImageCrossPress}>
                            <View style={styles.removeBtn}>
                                <Image source={icons.cross} style={styles.crossIcon} />
                            </View>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity
                        style={[styles.uploadBox, { borderColor: isDark ? '#444' : '#C2C2C2', backgroundColor: isDark ? '#2A2A2A' : '#F4F7FB' }]}
                        onPress={frontImagePress}
                        disabled={disabled}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.uploadIconWrap, { backgroundColor: isDark ? '#0D2A44' : '#E6F1FB' }]}>
                            <Image
                                source={img || icons.camera}
                                style={[img ? styles.placeholderImg : styles.cameraIcon, !img && { tintColor: '#378ADD' }]}
                                resizeMode="contain"
                            />
                        </View>
                        <Text style={[styles.uploadBoxLabel, { color: themeMode.textPrimary }]}>Front side</Text>
                    </TouchableOpacity>
                )}

                {/* Back image */}
                {backImage ? (
                    <View style={styles.imageWrap}>
                        <Image source={{ uri: backImage }} style={styles.uploadedImg} resizeMode="cover" />
                        <TouchableOpacity style={styles.removeBtnWrap} onPress={backImageCrossPress}>
                            <View style={styles.removeBtn}>
                                <Image source={icons.cross} style={styles.crossIcon} />
                            </View>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity
                        style={[styles.uploadBox, { borderColor: isDark ? '#444' : '#C2C2C2', backgroundColor: isDark ? '#2A2A2A' : '#F4F7FB' }]}
                        onPress={backImagePress}
                        disabled={disabled}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.uploadIconWrap, { backgroundColor: isDark ? '#0D2A44' : '#E6F1FB' }]}>
                            <Image
                                source={img || icons.camera}
                                style={[img ? styles.placeholderImg : styles.cameraIcon, !img && { tintColor: '#378ADD' }]}
                                resizeMode="contain"
                            />
                        </View>
                        <Text style={[styles.uploadBoxLabel, { color: themeMode.textPrimary }]}>Back side</Text>
                    </TouchableOpacity>
                )}

            </View>

            {adharIamgeError && (
                <Text style={styles.errText}>{adharIamgeError}</Text>
            )}
        </View>
    )
}

export default Uploadcart

const styles = StyleSheet.create({
    body: {
        paddingHorizontal: 14,
    },
    fieldLabel: {
        fontSize: 12, fontFamily: FONTS.medium, marginTop: 14, marginBottom: 6,
    },
    input: {
        height: 46, borderWidth: 1, borderRadius: 10,
        paddingHorizontal: 14, fontSize: 14,
        fontFamily: FONTS.regular,
    },
    errText: {
        color: '#E24B4A', fontSize: 12,
        fontFamily: FONTS.regular, marginTop: 4,
    },

    uploadRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 1,
        marginTop: 10,
    },
    uploadBox: {
        width: '48.5%',
        height: 100,
        borderRadius: 14,
        borderWidth: 1.5,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    uploadIconWrap: {
        width: 40, height: 40, borderRadius: 20,
        justifyContent: 'center', alignItems: 'center',
        marginBottom: 8,
    },
    cameraIcon: {
        width: 16, height: 16,
    },
    placeholderImg: {
        width: 24, height: 24,
    },
    uploadBoxLabel: {
        fontSize: 13, fontFamily: FONTS.semiBold,
    },

    imageWrap: {
        width: '48.5%',
        aspectRatio: 1.35,
        position: 'relative',
        borderRadius: 14,
        overflow: 'hidden',
    },
    uploadedImg: {
        width: '100%', height: '100%',
        borderRadius: 12,
    },
    removeBtnWrap: {
        position: 'absolute', top: 6, right: 6,
        zIndex: 100, elevation: 10,
    },
    removeBtn: {
        width: 24, height: 24, borderRadius: 12,
        backgroundColor: '#E24B4A',
        justifyContent: 'center', alignItems: 'center',
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3, shadowRadius: 3,
    },
    crossIcon: {
        width: 12, height: 12, tintColor: 'white',
    },
})