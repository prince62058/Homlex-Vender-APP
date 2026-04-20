import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS } from '../../../constants';
import { BottomSheet } from 'react-native-btr';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllBrandsThunk } from '../../../redux/homelyx/slices/catalog/catalogSlice';

const { height } = Dimensions.get('window');

// ─── Category Chips ───────────────────────────────────────────────────────────
export const CategoryChipBar = ({ categories, selectedId, onSelect, themeMode }) => {
    return (
        <View style={styles.chipBarWrapper}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipScroll}
            >
                <TouchableOpacity
                    onPress={() => onSelect(null)}
                    style={[
                        styles.chip,
                        { backgroundColor: !selectedId ? COLORS.primary : themeMode.isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }
                    ]}
                >
                    <Text style={[styles.chipText, { color: !selectedId ? '#fff' : themeMode.textPrimary }]}>All Categories</Text>
                </TouchableOpacity>

                {categories.map((cat) => {
                    const isSelected = selectedId === cat._id;
                    return (
                        <TouchableOpacity
                            key={cat._id}
                            onPress={() => onSelect(cat._id)}
                            style={[
                                styles.chip,
                                {
                                    backgroundColor: isSelected ? COLORS.primary : themeMode.isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6',
                                    borderColor: isSelected ? COLORS.primary : 'transparent',
                                    borderWidth: 1
                                }
                            ]}
                        >
                            <Text style={[styles.chipText, { color: isSelected ? '#fff' : themeMode.textPrimary }]}>{cat.name}</Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

// ─── Filter Bottom Sheet ──────────────────────────────────────────────────────
export const FilterBottomSheet = ({
    visible,
    onClose = () => {},
    themeMode,
    // Category Props
    categories = [], selectedCategory, onCategoryChange = () => {},
    // Status Props
    selectedStatus, onStatusChange = () => {},
    // Visibility Props
    selectedDisable, onDisableChange = () => {},
    // Brand Props
    selectedBrand, onBrandChange = () => {},
    // Actions
    onApply = () => {}, onReset = () => {}
}) => {
    const isDark = themeMode.isDark;
    const dispatch = useDispatch();
    const allBrands = useSelector(state => state.homelyx_catalog.allBrands) || [];

    // Fetch all brands when sheet opens (or category changes inside sheet)
    useEffect(() => {
        if (visible) {
            dispatch(fetchAllBrandsThunk(selectedCategory || null));
        }
    }, [visible, selectedCategory]);

    // When user taps a category inside the sheet → also refresh brands
    const handleCategoryChange = (id) => {
        onCategoryChange(id);
        dispatch(fetchAllBrandsThunk(id || null));
    };

    return (
        <BottomSheet
            visible={visible}
            onBackButtonPress={onClose}
            onBackdropPress={onClose}
        >
            <View style={[styles.sheetContainer, { backgroundColor: themeMode.background }]}>
                {/* Header */}
                <View style={[styles.sheetHeader, { borderBottomColor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}>
                    <Text style={[styles.sheetTitle, { color: themeMode.textPrimary }]}>Filters</Text>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                        <Ionicons name="close" size={24} color={themeMode.textPrimary} />
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.sheetContent} showsVerticalScrollIndicator={false}>
                    {/* Category Section */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionLabel, { color: themeMode.textMuted }]}>Product Category</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingRight: 20 }}
                        >
                            <TouchableOpacity
                                onPress={() => handleCategoryChange(null)}
                                style={[styles.modalChip, { backgroundColor: !selectedCategory ? COLORS.primary : isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6', marginRight: 10 }]}
                            >
                                <Text style={[styles.modalChipText, { color: !selectedCategory ? '#fff' : themeMode.textPrimary }]}>All</Text>
                            </TouchableOpacity>
                            {categories.map((cat) => {
                                const isSelected = selectedCategory === cat._id;
                                return (
                                    <TouchableOpacity
                                        key={cat._id}
                                        onPress={() => handleCategoryChange(cat._id)}
                                        style={[styles.modalChip, { backgroundColor: isSelected ? COLORS.primary : isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6', marginRight: 10 }]}
                                    >
                                        <Text style={[styles.modalChipText, { color: isSelected ? '#fff' : themeMode.textPrimary }]}>{cat.name}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>

                    {/* Brand Section — shows all brands or filtered brands as chips */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionLabel, { color: themeMode.textMuted }]}>Product Brand</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingRight: 20 }}
                        >
                            <TouchableOpacity
                                onPress={() => onBrandChange(null)}
                                style={[styles.modalChip, { backgroundColor: !selectedBrand ? COLORS.primary : isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6', marginRight: 10 }]}
                            >
                                <Text style={[styles.modalChipText, { color: !selectedBrand ? '#fff' : themeMode.textPrimary }]}>All</Text>
                            </TouchableOpacity>
                            {allBrands.map((brand) => {
                                const isSelected = selectedBrand?._id === brand._id;
                                return (
                                    <TouchableOpacity
                                        key={brand._id}
                                        onPress={() => onBrandChange(isSelected ? null : brand)}
                                        style={[styles.modalChip, { backgroundColor: isSelected ? COLORS.primary : isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6', marginRight: 10 }]}
                                    >
                                        <Text style={[styles.modalChipText, { color: isSelected ? '#fff' : themeMode.textPrimary }]}>{brand.name}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>

                    {/* Status Section */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionLabel, { color: themeMode.textMuted }]}>Approval Status</Text>
                        <View style={styles.chipGroup}>
                            {[
                                { label: 'All', value: 'ALL' },
                                { label: 'Approved', value: 'APPROVED' },
                                { label: 'Pending', value: 'PENDING' }
                            ].map(opt => {
                                const isSelected = selectedStatus === opt.value;
                                return (
                                    <TouchableOpacity
                                        key={opt.value}
                                        onPress={() => onStatusChange(opt.value)}
                                        style={[styles.modalChip, { backgroundColor: isSelected ? COLORS.primary : isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}
                                    >
                                        <Text style={[styles.modalChipText, { color: isSelected ? '#fff' : themeMode.textPrimary }]}>{opt.label}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* Visibility Section */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionLabel, { color: themeMode.textMuted }]}>Product Visibility</Text>
                        <View style={styles.chipGroup}>
                            {[
                                { label: 'Active', value: false },
                                { label: 'Disabled', value: true },
                                { label: 'All', value: 'ALL' }
                            ].map(opt => {
                                const isSelected = selectedDisable === opt.value;
                                return (
                                    <TouchableOpacity
                                        key={String(opt.value)}
                                        onPress={() => onDisableChange(opt.value)}
                                        style={[styles.modalChip, { backgroundColor: isSelected ? COLORS.primary : isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}
                                    >
                                        <Text style={[styles.modalChipText, { color: isSelected ? '#fff' : themeMode.textPrimary }]}>{opt.label}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>

                {/* Footer Actions */}
                <View style={[styles.sheetFooter, { borderTopColor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}>
                    <TouchableOpacity onPress={onReset} style={styles.resetBtn}>
                        <Text style={[styles.resetText, { color: isDark ? '#fff' : '#4B5563' }]}>Reset All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onApply} style={styles.applyBtn}>
                        <Text style={styles.applyText}>Apply Filters</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </BottomSheet>
    );
};

const styles = StyleSheet.create({
    chipBarWrapper: { paddingVertical: 8 },
    chipScroll: { paddingHorizontal: 20 },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 14,
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chipText: { fontSize: 13, fontFamily: FONTS.semiBold },

    // Sheet Styles
    sheetContainer: {
        maxHeight: height * 0.80,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingBottom: 20
    },
    sheetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderBottomWidth: 1,
    },
    sheetTitle: { fontSize: 18, fontFamily: FONTS.bold },
    closeBtn: { position: 'absolute', right: 20 },
    sheetContent: { padding: 20 },

    section: { marginBottom: 24 },
    sectionLabel: { fontSize: 12, fontFamily: FONTS.bold, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },

    chipGroup: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    modalChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
    },
    modalChipText: { fontSize: 13, fontFamily: FONTS.semiBold },

    sheetFooter: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        gap: 12
    },
    resetBtn: {
        flex: 1,
        height: 52,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB'
    },
    resetText: { fontSize: 15, fontFamily: FONTS.bold },
    applyBtn: {
        flex: 2,
        height: 52,
        borderRadius: 14,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    applyText: { fontSize: 15, fontFamily: FONTS.bold, color: '#fff' }
});
