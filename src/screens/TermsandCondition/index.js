import { View, Text, ScrollView, ActivityIndicator, useColorScheme, useWindowDimensions } from 'react-native'
import React, { useEffect, useMemo } from 'react'
import AppHeader from '../../component/AppHeader'
import styles from './styles'
import { useSelector, useDispatch } from 'react-redux'
import { fetchCompanyThunk } from '../../redux/homelyx/slices/company/companySlice'
import { COLORS, FONTS, SIZES, Theme } from '../../constants'
import RenderHtml from 'react-native-render-html';

const TermsandCondition = () => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const textColor = isDark ? '#FFFFFF' : COLORS.gray80;
    const dispatch = useDispatch();
    const { width } = useWindowDimensions();

    const { companyData, status } = useSelector(state => state.homelyx_company);

    useEffect(() => {
        dispatch(fetchCompanyThunk());
    }, [dispatch])

    const source = useMemo(() => ({
        html: companyData?.term_condition || '<p></p>'
    }), [companyData?.term_condition]);

    const baseStyle = useMemo(() => ({
        color: textColor,
        fontFamily: FONTS.medium,
        fontSize: 14,
        textAlign: "justify"
    }), [textColor]);

    const tagsStyles = useMemo(() => ({
        body: { color: textColor, fontFamily: FONTS.medium, fontSize: 14, textAlign: "justify" },
        p: { color: textColor },
        span: { color: textColor },
        li: { color: textColor },
        h1: { color: textColor },
        h2: { color: textColor },
        h3: { color: textColor }
    }), [textColor]);

    const isLoading = status === 'loading';

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Terms & Conditions" />
            {isLoading && !companyData ?
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator color={COLORS.primary} size={30} />
                </View>
                :
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center' }} >
                    <View style={{ width: SIZES.width * .93 }}>
                        <RenderHtml
                            contentWidth={width}
                            source={source}
                            baseStyle={baseStyle}
                            tagsStyles={tagsStyles}
                        />
                    </View>
                </ScrollView>
            }
        </View>
    )
}

export default TermsandCondition