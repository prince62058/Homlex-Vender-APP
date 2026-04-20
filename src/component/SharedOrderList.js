import React, { memo } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator, StyleSheet, Dimensions } from 'react-native';
import { COLORS, FONTS, SIZES, icons } from '../constants';

const { width } = Dimensions.get('window');

const FLATLIST_PERF = {
    initialNumToRender: 8,
    maxToRenderPerBatch: 10,
    windowSize: 10,
    removeClippedSubviews: true,
};

const SharedOrderList = memo(({
    data,
    renderItem,
    onRefresh,
    refreshing,
    onEndReached,
    downloading,
    noDataText,
    themeMode,
    isInitialLoading = false // New prop
}) => {
    if (isInitialLoading && (!data || data.length === 0)) {
        return (
            <View style={[styles.noDataMain, { backgroundColor: themeMode.background }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    if (data && data.length > 0) {
        return (
            <FlatList
                data={data}
                contentContainerStyle={styles.innercontainer}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item?._id?.toString()}
                onRefresh={onRefresh}
                refreshing={refreshing}
                renderItem={renderItem}
                onEndReached={onEndReached}
                onEndReachedThreshold={0.5}
                {...FLATLIST_PERF}
                ListFooterComponent={() => downloading && (
                    <View style={styles.loadingFooter}>
                        <ActivityIndicator size="large" color={COLORS.primary} />
                    </View>
                )}
            />
        );
    }

    return (
        <View style={[styles.noDataMain, { backgroundColor: themeMode.background }]}>
            <Image source={icons.noData} resizeMode='contain' style={styles.noDataIcon} />
            <Text style={[styles.noText, { color: themeMode.textMuted }]}>
                {noDataText || 'NO DATA AVAILABLE'}
            </Text>
        </View>
    );
});

const styles = StyleSheet.create({
    innercontainer: {
        alignSelf: 'center',
        width: width * 0.94,
        paddingTop: 10,
        paddingBottom: 20,
    },
    noDataMain: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    noDataIcon: {
        width: SIZES.width * .6,
        height: SIZES.width * .6
    },
    noText: {
        fontSize: 16,
        fontFamily: FONTS.semiBold,
        marginTop: 10,
        letterSpacing: 0.5,
    },
    loadingFooter: { marginBottom: 20 },
});

export default SharedOrderList;
