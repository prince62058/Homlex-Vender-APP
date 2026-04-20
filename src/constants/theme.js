import { Dimensions } from "react-native";
const { width, height } = Dimensions.get("window");

export const COLORS = {
    // ===== Brand =====
    primary: '#1978BD',
    secondary: '#0F202A',
    primaryLight: '#F2F9FF',

    // ===== Layout =====
    background: '#FFFFFF',
    surface: '#F8FAFC',
    card: '#FFFFFF',

    // ===== Status Colors =====
    success: '#16A34A',
    successLight: '#DCFCE7',
    successDark: '#0F7A36',
    danger: '#DC2626',
    dangerLight: '#FEE2E2',
    dangerDark: '#B91C1C',

    // ===== Text =====
    textPrimary: '#1A1D1F',
    textSecondary: '#5F6165',
    textMuted: '#72767C',
    text: '#000000',

    // ===== Gray Scale (New) =====
    gray50: '#F2F2F2',
    gray100: '#E0E4E7',
    gray200: '#A4A5A6',
    gray300: '#7C7C8D',
    gray400: '#72767C',
    gray500: '#5F6165',
    gray600: '#242731',

    // ===== UI =====
    border: '#E0E4E7',
    shadow: 'rgba(0,0,0,0.08)',

    // ===== Legacy/General Colors =====
    white: "#FFFFFF",
    black: "#000000",
    black1: "rgba(100, 100, 100, 1)",
    black25: "rgba(0, 0, 0, 0.25)",
    blue: "#1080E9",
    gray: "#616161",
    gray2: "#F7F7F7",
    gray1: "rgba(101, 98, 98, 1)",
    gray10: "rgba(89, 84, 84, 1)",
    gray20: "#CCCCCC",
    gray30: "#A1A1A1",
    gray40: "#999999",
    gray70: "#4C4C4C",
    gray80: "#333333",
    gray85: "#242526",
    gray90: "#191919",
    light: "#CDCDCD",
    lightGray: "#C1C1C1",
    lightGray1: "#DDDDDD",
    lightGray10: "rgba(242, 242, 242, 1)",
    lightGray31: "rgba(196, 196, 196, 0.31)",
    yellow: "#FFC107",
    orange: "#FF3D00",
    green: "#00FF47",
    green10: "rgba(30, 125, 40, 1)",
    green1: "rgba(71, 183, 43, 1)",
    darkBackground: '#0B141A',
    transparent: 'transparent',
}

export const SIZES = {
    // global sizes
    base: 8,
    font: 14,
    radius: 12,
    padding: 24,
    padding1: 15,
    margin: 20,

    // font sizes
    largeTitle: 40,
    h1: 30,
    h2: 22,
    h3: 16,
    h4: 14,
    h5: 12,
    body1: 30,
    body2: 22,
    body3: 16,
    body4: 14,
    body5: 12,

    // app dimensions
    width,
    height
};

export const FONTS = {
    //Font family
    black: 'Poppins-Black-900',
    bold: 'Poppins-Bold-700',
    semiBold: 'Poppins-SemiBold-600',
    medium: 'Poppins-Medium-500',
    regular: 'Poppins-Regular-400',
    light: 'Poppins-Light-300',
    thin: 'Poppins-Thin-250',

    largeTitle: { fontFamily: "Poppins Black", fontSize: SIZES.largeTitle },
    h1: { fontFamily: "Poppins Bold", fontSize: SIZES.h1, lineHeight: 36 },
    h2: { fontFamily: "Poppins Bold", fontSize: SIZES.h2, lineHeight: 30 },
    h3: { fontFamily: "Poppins SemiBold", fontSize: SIZES.h3, lineHeight: 22 },
    h4: { fontFamily: "Poppins SemiBold", fontSize: SIZES.h4, lineHeight: 22 },
    h5: { fontFamily: "Poppins SemiBold", fontSize: SIZES.h5, lineHeight: 22 },
    body1: { fontFamily: "Poppins Regular", fontSize: SIZES.body1, lineHeight: 36 },
    body2: { fontFamily: "Poppins Regular", fontSize: SIZES.body2, lineHeight: 30 },
    body3: { fontFamily: "Poppins Regular", fontSize: SIZES.body3, lineHeight: 22 },
    body4: { fontFamily: "Poppins Regular", fontSize: SIZES.body4, lineHeight: 22 },
    body5: { fontFamily: "Poppins Regular", fontSize: SIZES.body5, lineHeight: 22 },
};

export const Theme = {
    light: {
        isDark: false,
        // ===== Brand =====
        primary: COLORS.primary,
        secondary: COLORS.secondary,
        primaryLight: COLORS.primaryLight,

        // ===== Layout =====
        background: COLORS.background,
        surface: COLORS.surface,
        card: COLORS.card,

        // ===== Status Colors =====
        success: COLORS.success,
        successLight: COLORS.successLight,
        successDark: COLORS.successDark,

        danger: COLORS.danger,
        dangerLight: COLORS.dangerLight,
        dangerDark: COLORS.dangerDark,

        // ===== Text =====
        textPrimary: COLORS.textPrimary,
        textSecondary: COLORS.textSecondary,
        textMuted: COLORS.textMuted,
        text: COLORS.text,

        // ===== Gray Scale =====
        gray50: COLORS.gray50,
        gray100: COLORS.gray100,
        gray200: COLORS.gray200,
        gray300: COLORS.gray300,
        gray400: COLORS.gray400,
        gray500: COLORS.gray500,
        gray600: COLORS.gray600,

        // ===== UI =====
        border: COLORS.border,
        shadow: COLORS.shadow,
    },

    dark: {
        isDark: true,
        // ===== Brand =====
        primary: '#4DA3E3',
        primaryPressed: '#1D8CDC',
        secondary: '#020C14',
        primaryLight: '#1F4E79',

        // ===== Layout =====
        background: '#0B141A',
        surface: '#121E26',
        card: '#16232D',

        // ===== Status Colors =====
        success: '#22C55E',
        successLight: '#052E16',
        successDark: '#16A34A',

        danger: '#EF4444',
        dangerLight: '#450A0A',
        dangerDark: '#DC2626',

        // ===== Text =====
        textPrimary: '#E6E9EF',
        textSecondary: '#A0A6B0',
        textMuted: '#7B8290',
        text: '#ffffff',

        // ===== Gray Scale =====
        gray50: '#041c24ff',
        gray100: '#2E3440',
        gray200: '#3A404C',
        gray300: '#5C6470',
        gray400: '#7B8290',
        gray500: '#A0A6B0',
        gray600: '#E6E9EF',

        // ===== UI =====
        border: '#2E3440',
        shadow: 'rgba(0,0,0,0.6)',
    },
};

export const darkTheme = {
    backgroundColor: COLORS.darkBackground,
}

export const lightTheme = {
    backgroundColor: COLORS.white,
}

const appTheme = { COLORS, SIZES, FONTS, Theme };

export default appTheme;