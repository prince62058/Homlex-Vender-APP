import React, { useState, memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS } from '../../../constants';
import InputText from '../../../component/InputText';
import CustomModal from '../../../component/CustomModal';

// ─── Section Card ──────────────────────────────────────────────────────────────
export const SectionCard = memo(({ title, icon, children, cardBg, border, isDark, primary, textMain }) => (
    <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor: border }]}>
        <View style={styles.sectionHead}>
            <View style={[styles.sectionIcon, { backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : '#EEF2FF' }]}>
                <Ionicons name={icon} size={16} color={primary} />
            </View>
            <Text style={[styles.sectionTitle, { color: textMain }]}>{title}</Text>
        </View>
        <View style={styles.sectionBody}>{children}</View>
    </View>
));

// ─── Dropdown Field ────────────────────────────────────────────────────────────
export const DropdownField = memo(({ label, value, placeholder = 'Select', onPress, disabled, border, isDark, textMain, muted, themeMode, errorMsg }) => (
    <View style={styles.dropdownMain}>
        {label && <Text style={[styles.labeltext, { color: errorMsg ? '#ef4444' : themeMode.textSecondary }]} numberOfLines={1}>{label}</Text>}
        <TouchableOpacity onPress={disabled ? undefined : onPress} activeOpacity={0.7} style={[styles.dropdownBox, { borderColor: errorMsg ? '#ef4444' : border, backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#F9FAFB' }]}>
            <Text style={[styles.dropValue, { color: value ? textMain : muted }]} numberOfLines={1}>{value || placeholder}</Text>
            <Ionicons name="chevron-down" size={16} color={muted} />
        </TouchableOpacity>
        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
    </View>
));

// ─── Chip Group ────────────────────────────────────────────────────────────────
export const ChipGroup = ({ title, placeholder, data, onAdd, onRemove, color, textMain, muted, isDark, errorMsg }) => {
    const [input, setInput] = useState('');
    const mainColor = color || COLORS.primary;

    const handleAdd = () => {
        if (input.trim()) { onAdd(input.trim()); setInput(''); }
    };

    return (
        <View style={styles.inputSpacing}>
            <Text style={[styles.labeltext, { color: errorMsg ? '#ef4444' : muted, marginBottom: 8 }]}>{title}</Text>
            <View style={styles.chipInputRow}>
                <View style={styles.chipInputWrapper}>
                    <InputText
                        placeholder={placeholder}
                        value={input}
                        onChangeText={setInput}
                        containerStyle={styles.noMargin}
                        inputStyle={styles.fixedHeightInput}
                        errorMsg={errorMsg}
                        onSubmitEditing={handleAdd}
                    />
                </View>
                <TouchableOpacity style={[styles.chipBtn, { backgroundColor: mainColor, marginTop: errorMsg ? -20 : 0 }]} onPress={handleAdd}>
                    <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
            </View>
            <View style={styles.chipWrap}>
                {(Array.isArray(data) ? data : []).map((item, i) => (
                    <TouchableOpacity key={i} style={[styles.chip, { backgroundColor: isDark ? `${mainColor}20` : `${mainColor}15` }]} onPress={() => onRemove(i)}>
                        <Text style={[styles.chipText, { color: mainColor }]}>{item}</Text>
                        <Ionicons name="close-circle" size={16} color={mainColor} style={{ marginLeft: 6 }} />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

// ─── Specification Group ────────────────────────────────────────────────────────
export const SpecificationGroup = ({ title, data, onAdd, onRemove, color, textMain, muted, isDark, errorMsg }) => {
    const [key, setKey] = useState('');
    const [value, setValue] = useState('');
    const mainColor = color || COLORS.primary;

    const handleAdd = () => {
        if (key.trim() && value.trim()) {
            onAdd({ key: key.trim(), value: value.trim() });
            setKey('');
            setValue('');
        }
    };

    return (
        <View style={styles.inputSpacing}>
            <Text style={[styles.labeltext, { color: errorMsg ? '#ef4444' : muted, marginBottom: 8 }]}>{title}</Text>

            <View style={styles.gridRow}>
                <View style={styles.gridColLeft}>
                    <InputText
                        placeholder="e.g. Color"
                        value={key}
                        onChangeText={setKey}
                        containerStyle={styles.noMargin}
                        inputStyle={styles.fixedHeightInput}
                    />
                </View>
                <View style={styles.gridColRight}>
                    <View style={styles.chipInputRow}>
                        <View style={styles.chipInputWrapper}>
                            <InputText
                                placeholder="e.g. Red"
                                value={value}
                                onChangeText={setValue}
                                containerStyle={styles.noMargin}
                                inputStyle={styles.fixedHeightInput}
                                onSubmitEditing={handleAdd}
                            />
                        </View>
                        <TouchableOpacity
                            style={[styles.chipBtn, { backgroundColor: mainColor }]}
                            onPress={handleAdd}
                        >
                            <Ionicons name="add" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {errorMsg ? <Text style={[styles.errorText, { marginTop: -8, marginBottom: 8 }]}>{errorMsg}</Text> : null}

            <View style={styles.chipWrap}>
                {(Array.isArray(data) ? data : []).map((item, i) => (
                    <TouchableOpacity
                        key={i}
                        style={[styles.chip, { backgroundColor: isDark ? `${mainColor}20` : `${mainColor}15` }]}
                        onPress={() => onRemove(i)}
                    >
                        <Text style={[styles.chipText, { color: mainColor }]}>
                            <Text style={{ fontFamily: FONTS.bold }}>{item.key}:</Text> {item.value}
                        </Text>
                        <Ionicons name="close-circle" size={16} color={mainColor} style={{ marginLeft: 6 }} />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

// ─── Variant Item ──────────────────────────────────────────────────────────────
// No static units here — `units` must be passed by parent (e.g. AddEditProduct)
const UNITS = [];

export const VariantItem = memo(({ variant, index, totalVariants, updateVariant, removeVariant, openPicker, stylesConfig, variantErrors = {}, units = UNITS }) => (
    <View style={[styles.variantCard, { borderColor: stylesConfig.border, backgroundColor: stylesConfig.isDark ? 'rgba(255,255,255,0.02)' : '#F9FAFB' }]}>
        <View style={styles.variantCardHead}>
            <Text style={[styles.variantBadgeText, { color: stylesConfig.primary }]}>Variant {index + 1}</Text>
            {totalVariants > 1 && (
                <TouchableOpacity style={styles.trashBtn} onPress={() => removeVariant(variant.id)}>
                    <Ionicons name="trash-outline" size={18} color="#ef4444" />
                </TouchableOpacity>
            )}
        </View>

        <View style={styles.gridRow}>
            <View style={styles.gridColLeft}>
                <DropdownField label="Unit" value={variant.unit} onPress={() => openPicker('unit', 'Select Unit', units, variant.id)} {...stylesConfig} />
            </View>
            <View style={styles.gridColRight}>
                <InputText label="Qty / Size *" placeholder="1" keyboardType="numeric" value={variant.value?.toString()} onChangeText={v => updateVariant(variant.id, 'value', v)} errorMsg={variantErrors.value} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
            </View>
        </View>

        <View style={styles.gridRow}>
            <View style={styles.gridColLeft}>
                <InputText label="MRP (₹) *" placeholder="0.00" keyboardType="numeric" value={variant.mrp?.toString()} onChangeText={v => updateVariant(variant.id, 'mrp', v)} errorMsg={variantErrors.mrp} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
            </View>
            <View style={styles.gridColRight}>
                <InputText label="Selling Price (₹) *" placeholder="0.00" keyboardType="numeric" value={variant.price?.toString()} onChangeText={v => updateVariant(variant.id, 'price', v)} errorMsg={variantErrors.price} inputStyle={[styles.fixedHeightInput, { fontFamily: FONTS.bold }]} containerStyle={styles.noMargin} />
            </View>
        </View>

        <View style={styles.gridRow}>
            <View style={styles.gridColLeft}>
                <InputText label="Discount (%)" placeholder="0" keyboardType="numeric" value={variant.discount?.toString()} onChangeText={v => updateVariant(variant.id, 'discount', v)} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
            </View>
            <View style={styles.gridColRight}>
                <InputText label="Stock Qty *" placeholder="0" keyboardType="numeric" value={variant.stock?.toString()} onChangeText={v => updateVariant(variant.id, 'stock', v)} errorMsg={variantErrors.stock} inputStyle={[styles.fixedHeightInput, { color: COLORS.primary }]} containerStyle={styles.noMargin} />
            </View>
        </View>
    </View>
));

// ─── Data Selection Modal ──────────────────────────────────────────────────────
export const DataSelectionModal = memo(({ visible, title, data, onSelect, onClose, stylesConfig, selected }) => (
    <CustomModal isVisible={visible} onBackdropPress={onClose}>
        <View style={[styles.modalBox, { backgroundColor: stylesConfig.cardBg }]}>
            <View style={[styles.modalHeader, { borderBottomColor: stylesConfig.border }]}>
                <Text style={[styles.modalTitle, { color: stylesConfig.textMain }]}>{title}</Text>
                <TouchableOpacity onPress={onClose}>
                    <Ionicons name="close" size={24} color={stylesConfig.textMain} />
                </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 350 }}>
                {data.map((item, idx) => {
                    const isObject = typeof item === 'object' && item !== null;
                    const label = isObject ? item.label : item;
                    const value = isObject ? item.value : item;
                    const isSelected = Array.isArray(selected) ? selected.includes(value) : selected === value;

                    return (
                        <TouchableOpacity key={`modal-item-${idx}`} onPress={() => onSelect(value)} style={[styles.modalItem, { borderBottomColor: stylesConfig.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
                            <Text style={[styles.modalItemText, { color: stylesConfig.textMain }]}>{label}</Text>
                            {isSelected ? <Ionicons name="checkmark-circle" size={20} color={stylesConfig.primary} /> : <View style={{ width: 20 }} />}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    </CustomModal>
));

// ─── Success Status Modal ──────────────────────────────────────────────────────
export const SuccessStatusModal = memo(({ visible, title, onDone, stylesConfig }) => (
    <CustomModal isVisible={visible} onBackdropPress={() => { }}>
        <View style={[styles.modalBox, { backgroundColor: stylesConfig.cardBg, alignItems: 'center', padding: 24 }]}>
            <Ionicons name="checkmark-done-circle" size={64} color="#10b981" />
            <Text style={[styles.successTitle, { color: stylesConfig.textMain, marginTop: 16 }]}>{title}</Text>
            <TouchableOpacity style={[styles.successBtn, { backgroundColor: '#10b981', marginTop: 24 }]} onPress={onDone}>
                <Text style={styles.successBtnText}>Done</Text>
            </TouchableOpacity>
        </View>
    </CustomModal>
));

// ─── Media Gallery ─────────────────────────────────────────────────────────────
export const MediaGallery = memo(({ data, onRemove, type = 'image', isDark }) => {
    const validData = (Array.isArray(data) ? data : []).filter(item => {
        if (typeof item === 'string') return item.trim().length > 0;
        if (typeof item === 'object' && item !== null) return true;
        return false;
    });

    if (validData.length === 0) return null;

    return (
        <View style={styles.galleryWrap}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.galleryScroll}>
                {validData.map((item, index) => {
                    const isVideo = type === 'video';
                    const thumbUri = isVideo ? (typeof item === 'object' ? item.thumbnail : null) : item;

                    return (
                        <View key={index} style={[styles.galleryItem, { borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#eee' }]}>
                            {isVideo && !thumbUri ? (
                                <View style={styles.videoPlaceholder}>
                                    <Ionicons name="videocam" size={24} color="#9ca3af" />
                                    <Text style={styles.videoText} numberOfLines={1}>Video {index + 1}</Text>
                                </View>
                            ) : (
                                <View style={styles.thumbWrapper}>
                                    <Image source={{ uri: thumbUri }} style={styles.galleryImg} />
                                    {isVideo && (
                                        <View style={styles.playOverlay}>
                                            <Ionicons name="play-circle" size={24} color="rgba(255,255,255,0.9)" />
                                        </View>
                                    )}
                                </View>
                            )}
                            <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove(index)}>
                                <Ionicons name="close-circle" size={20} color="#ef4444" />
                            </TouchableOpacity>
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    );
});

// ─── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    sectionCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
    sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    sectionIcon: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    sectionTitle: { fontSize: 15, fontFamily: FONTS.black },
    sectionBody: { marginTop: 4 },
    dropdownMain: { width: '100%' },
    dropdownBox: { height: 52, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    labeltext: { fontSize: 12, fontFamily: FONTS.semiBold, textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: 4, marginBottom: 8 },
    dropValue: { fontSize: 13, fontFamily: FONTS.medium, flex: 1, paddingRight: 8 },
    errorText: { fontSize: 11, color: '#ef4444', fontFamily: FONTS.medium, marginTop: 4, marginLeft: 6 },
    inputSpacing: { marginBottom: 16 },
    noMargin: { marginBottom: 0, marginTop: 0 },
    fixedHeightInput: { height: 52 },
    gridRow: { flexDirection: 'row', alignItems: 'flex-start', width: '100%', marginBottom: 16 },
    gridColLeft: { flex: 1, paddingRight: 6 },
    gridColRight: { flex: 1, paddingLeft: 6 },
    variantCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginTop: 8, marginBottom: 16 },
    variantCardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    variantBadgeText: { fontSize: 14, fontFamily: FONTS.bold },
    trashBtn: { padding: 4 },
    priceHighlightBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, paddingVertical: 10, borderTopWidth: 1, borderTopColor: 'rgba(150,150,150,0.2)' },
    priceHighlightLabel: { fontSize: 13, fontFamily: FONTS.semiBold },
    priceHighlightValue: { fontSize: 18, fontFamily: FONTS.black },
    chipInputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    chipInputWrapper: { flex: 1 },
    chipBtn: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginLeft: 12 },
    chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
    chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20, marginRight: 10, marginBottom: 10 },
    chipText: { fontSize: 13, fontFamily: FONTS.bold },
    successTitle: { fontSize: 20, fontFamily: FONTS.black },
    successBtn: { width: '100%', height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    successBtnText: { color: '#fff', fontSize: 15, fontFamily: FONTS.bold },
    modalBox: { borderRadius: 24, width: '92%', alignSelf: 'center', overflow: 'hidden' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 52, paddingHorizontal: 20, borderBottomWidth: 1 },
    modalTitle: { fontSize: 17, fontFamily: FONTS.black },
    modalItem: { paddingVertical: 18, paddingHorizontal: 20, borderBottomWidth: 1 },
    modalItemText: { fontSize: 15, fontFamily: FONTS.medium },
    galleryWrap: { marginTop: 12, marginBottom: 4 },
    galleryScroll: { paddingRight: 20 },
    galleryItem: { width: 70, height: 70, borderRadius: 12, borderWidth: 1, marginRight: 12, position: 'relative', overflow: 'hidden', backgroundColor: 'rgba(150,150,150,0.05)' },
    galleryImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    videoPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 4 },
    videoText: { fontSize: 10, fontFamily: FONTS.medium, color: '#9ca3af', marginTop: 2 },
    thumbWrapper: { width: '100%', height: '100%', position: 'relative' },
    playOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.1)', justifyContent: 'center', alignItems: 'center' },
    removeBtn: { position: 'absolute', top: -2, right: -2, backgroundColor: '#fff', borderRadius: 10 },

    successBtn: { width: '100%', height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    successBtnText: { color: '#fff', fontSize: 15, fontFamily: FONTS.bold },
    modalBox: { borderRadius: 24, width: '92%', alignSelf: 'center', overflow: 'hidden' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 52, paddingHorizontal: 20, borderBottomWidth: 1 },
    modalTitle: { fontSize: 17, fontFamily: FONTS.black },
    modalItem: { paddingVertical: 18, paddingHorizontal: 20, borderBottomWidth: 1 },
    modalItemText: { fontSize: 15, fontFamily: FONTS.medium },
    galleryWrap: { marginTop: 12, marginBottom: 4 },
    galleryScroll: { paddingRight: 20 },
    galleryItem: { width: 70, height: 70, borderRadius: 12, borderWidth: 1, marginRight: 12, position: 'relative', overflow: 'hidden', backgroundColor: 'rgba(150,150,150,0.05)' },
    galleryImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    videoPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 4 },
    videoText: { fontSize: 10, fontFamily: FONTS.medium, color: '#9ca3af', marginTop: 2 },
    thumbWrapper: { width: '100%', height: '100%', position: 'relative' },
    playOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.1)', justifyContent: 'center', alignItems: 'center' },
    removeBtn: { position: 'absolute', top: -2, right: -2, backgroundColor: '#fff', borderRadius: 10 },
});
