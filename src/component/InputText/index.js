import { StyleSheet, Text, View, Dimensions, TextInput, useColorScheme, Platform } from 'react-native'
const { height, width } = Dimensions.get("window")
import React, { useState } from 'react'
import { COLORS, FONTS, SIZES, Theme } from '../../constants'

const InputText = ({ label, placeholder, keyboardType, maxLength, value, onChangeText, errorMsg, editable, numberOfLines, multiline, inputStyle, inputBoxStyle, labelStyle, containerStyle, validationRegex, allowDecimal = true }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const [isFocused, setIsFocused] = useState(false);
    const handleTextChange = (text) => {
        let filteredText = text;

        // Rule 1: No emojis (for all inputs)
        filteredText = filteredText.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E6}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F3FB}-\u{1F3FF}\u{1F170}-\u{1F251}]/gu, '');

        // Rule 2: Custom Validation Regex (If provided)
        if (validationRegex) {
            filteredText = filteredText.replace(validationRegex, '');
        }

        // Rule 3: Numbers only (if keyboardType is numeric and no custom regex provided)
        else if (keyboardType === 'numeric' || keyboardType === 'number-pad' || keyboardType === 'phone-pad') {
            const regex = allowDecimal ? /[^0-9.]/g : /[^0-9]/g;
            filteredText = filteredText.replace(regex, '');
        }

        onChangeText && onChangeText(filteredText);
    };

    return (
        <View style={[styles.main, containerStyle]}>
            {label &&
                <Text style={[
                    styles.labeltext, 
                    { color: themeMode.textSecondary }, 
                    labelStyle
                ]}>
                    {label}
                </Text>
            }
            <View style={[
                styles.mainbox, 
                { 
                    backgroundColor: themeMode.surface,
                    borderColor: errorMsg ? themeMode.danger : (isFocused ? themeMode.primary : themeMode.border),
                    borderWidth: isFocused ? 1.5 : 1,
                    shadowColor: errorMsg ? themeMode.danger : themeMode.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: isFocused ? (isDark ? 0.3 : 0.15) : 0,
                    shadowRadius: 6,
                    elevation: isFocused ? 3 : 0,
                },
                { height: multiline ? undefined : (inputBoxStyle?.height || 52) }, 
                inputBoxStyle
            ]}>
                <TextInput
                    placeholder={placeholder}
                    placeholderTextColor={themeMode.textMuted}
                    style={[
                        styles.placeholder, 
                        { color: themeMode.textPrimary },
                        { height: multiline ? undefined : (inputStyle?.height || inputBoxStyle?.height || 52) }, 
                        multiline && { paddingTop: 12 }, // Fixed: prevents text from sticking to the top
                        inputStyle
                    ]}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    value={value?.toString() || ''}
                    onChangeText={handleTextChange}
                    editable={editable}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    textAlignVertical={multiline ? 'top' : 'center'}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                />
            </View>
            {
                errorMsg &&
                <Text style={[styles.errorText, { color: themeMode.danger }]} >{errorMsg}</Text>
            }
        </View>
    )
}
export default InputText
const styles = StyleSheet.create({
    main: {
        marginTop: 18,
        width: '100%',
    },
    mainbox: {
        flexDirection: 'row',
        alignSelf: 'stretch',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholder: {
        flex: 1,
        paddingHorizontal: 18,
        paddingVertical: Platform.OS === 'android' ? 0 : undefined,
        fontFamily: FONTS.regular,
        fontSize: 16,
    },
    labeltext: {
        fontSize: 12,
        fontFamily: FONTS.semiBold,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginLeft: 4,
        marginBottom: 8,
        lineHeight: 16,
    },
    errorText: {
        fontSize: 12,
        fontFamily: FONTS.medium,
        marginTop: 6,
        marginLeft: 6,
    }
})