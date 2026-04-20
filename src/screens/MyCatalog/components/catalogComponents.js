import React, { memo } from 'react';
import { View, Text, TouchableOpacity, Image, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS } from '../../../constants';
import CustomModal from '../../../component/CustomModal';
import Cartbtn from '../../../component/Cartbtn';
import { catalogStyles as s } from './catalogStyles';

// ─── Shared FlatList performance config ───────────────────────────────────────
export const FLATLIST_PERF_PROPS = {
    initialNumToRender: 8,
    maxToRenderPerBatch: 10,
    windowSize: 10,
    removeClippedSubviews: true,
};

// ─── Screen Header ─────────────────────────────────────────────────────────────
export const CatalogHeader = memo(({ title, navigation, themeMode, productCount, onFilterPress, activeFilterCount }) => (
    <View style={s.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
                <Ionicons name="arrow-back" size={24} color={themeMode.textPrimary} />
            </TouchableOpacity>
            <View style={{ marginLeft: 8 }}>
                <Text style={[s.headerTitle, { color: themeMode.textPrimary }]}>{title}</Text>
                {productCount !== undefined && (
                    <Text style={{ fontSize: 11, fontFamily: FONTS.medium, color: themeMode.textMuted }}>
                        {productCount} Items found
                    </Text>
                )}
            </View>
        </View>

        <TouchableOpacity
            onPress={onFilterPress}
            style={[
                s.headerFilterBtn,
                { backgroundColor: activeFilterCount > 0 ? COLORS.primary : themeMode.isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }
            ]}
        >
            <Ionicons
                name="options-outline"
                size={20}
                color={activeFilterCount > 0 ? '#fff' : themeMode.textPrimary}
            />
            {activeFilterCount > 0 && (
                <View style={s.filterBadge}>
                    <Text style={s.filterBadgeText}>{activeFilterCount}</Text>
                </View>
            )}
        </TouchableOpacity>
    </View>
));

// ─── Footer Add Button ─────────────────────────────────────────────────────────
export const CatalogFooterBtn = memo(({ label, onPress, themeMode }) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[
            s.footer,
            {
                // backgroundColor: themeMode.background,
                paddingBottom: Platform.OS === 'ios' ? insets.bottom + 10 : Math.max(insets.bottom, 0) + 10
            }
        ]}>
            <Cartbtn
                text={label}
                onPress={onPress}
                btnstyle={s.mainActionBtn}
            />
        </View>
    );
});

// ─── Product Card ──────────────────────────────────────────────────────────────
export const ProductCard = memo(({ item, isDark, themeMode, onEdit }) => (
    <TouchableOpacity
        activeOpacity={0.9}
        onPress={onEdit}
        style={[s.storefrontCard, { backgroundColor: themeMode.card }]}
    >
        <View style={[s.storefrontImageBox, { backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#F3F4F6' }]}>
            <Image source={{ uri: item.image }} style={s.storefrontImg} />

            {/* 🏷️ Status Badge (Top Right) */}
            <View style={[s.floatingStockPill, {
                top: 8, right: 8, left: undefined,
                backgroundColor: item.status === 'APPROVED' ? '#10b981' : '#f59e0b',
                paddingRight: 10
            }]}>
                <Ionicons
                    name={item.status === 'APPROVED' ? "checkmark-circle" : "hourglass-outline"}
                    size={11} color="#fff" style={{ marginRight: 4 }}
                />
                <Text style={s.floatingStockText}>{item.status}</Text>
            </View>

            {/* 🚫 Disabled Overlay */}
            {item.disable && (
                <View style={s.disabledOverlay}>
                    <View style={s.disabledLabel}>
                        <Text style={s.disabledLabelText}>Off-Store</Text>
                    </View>
                </View>
            )}
        </View>

        <View style={s.storefrontInfo}>
            <Text style={[s.storefrontTitle, { color: themeMode.textPrimary }]} numberOfLines={1}>{item.name}</Text>
            <Text style={[s.storefrontSub, { color: themeMode.textMuted }]} numberOfLines={1}>
                {item.brand} • {item.category}
            </Text>
            
            {item.variantCount > 0 && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Ionicons name="layers-outline" size={10} color={COLORS.primary} style={{ marginRight: 4 }} />
                    <Text style={{ fontSize: 10, fontFamily: FONTS.semiBold, color: COLORS.primary }}>
                        {item.variantCount} {item.variantCount === 1 ? "Variant" : "Variants"}
                    </Text>
                </View>
            )}

            {/* 📊 Business Stats Row */}
            <View style={s.statRow}>
                <View style={s.statItem}>
                    <Ionicons name="cube-outline" size={12} color="#6B7280" />
                    <Text style={s.statText}>{item.totalStock} Stock</Text>
                </View>
                <View style={s.statItem}>
                    <Ionicons name="trending-up-outline" size={12} color="#6B7280" />
                    <Text style={s.statText}>{item.sold} Sold</Text>
                </View>
            </View>

            <View style={[s.storefrontPriceRow, { marginTop: 10 }]}>
                <View>
                    <View style={s.priceCapsule}>
                        <Text style={[s.storefrontPrice, { color: COLORS.primary }]}>₹{item.price}</Text>
                    </View>
                    {item.mrp > item.price && (
                        <Text style={[s.mrpText, { color: themeMode.textMuted }]}>₹{item.mrp}</Text>
                    )}
                </View>

                <TouchableOpacity style={s.miniActionBtn} onPress={onEdit}>
                    <Ionicons name="pencil" size={14} color={COLORS.primary} />
                </TouchableOpacity>
            </View>
        </View>
    </TouchableOpacity>
));

// ─── Service Card ──────────────────────────────────────────────────────────────
export const ServiceCard = memo(({ item, isDark, themeMode, onEdit }) => {
    const statusColor =
        item.categoryStatus === 'approved' ? '#10b981' :
            item.categoryStatus === 'pending' ? '#f59e0b' : '#ef4444';

    const statusIcon =
        item.categoryStatus === 'approved' ? 'checkmark-circle' :
            item.categoryStatus === 'pending' ? 'hourglass-outline' : 'close-circle-outline';

    // Image logic: use icon or first images if available
    const imageUrl = item.icon || (Array.isArray(item.banner) && item.banner.length > 0 ? item.banner[0].url : (item.images && item.images.length > 0 ? item.images[0] : null));

    const fullImageUrl = imageUrl ? (imageUrl.startsWith('http') ? imageUrl : `https://satyakabir-bucket.sgp1.digitaloceanspaces.com/${imageUrl}`) : null;

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onEdit}
            style={[s.storefrontCard, { backgroundColor: themeMode.card }]}
        >
            <View style={[s.storefrontImageBox, { backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(37, 99, 235, 0.04)' }]}>
                {fullImageUrl ? (
                    <Image source={{ uri: fullImageUrl }} style={[s.storefrontImg, { width: '100%', height: '100%' }]} />
                ) : (
                    <Ionicons name="construct-outline" size={32} color={COLORS.primary} />
                )}

                <View style={[s.floatingStockPill, { backgroundColor: statusColor, top: 10, left: 10 }]}>
                    <Ionicons name={statusIcon} size={10} color="#fff" style={{ marginRight: 4 }} />
                    <Text style={s.floatingStockText}>{item.categoryStatus?.toUpperCase() || 'SERVICE'}</Text>
                </View>
            </View>

            <View style={s.storefrontInfo}>
                <Text style={[s.storefrontTitle, { color: themeMode.textPrimary }]} numberOfLines={1}>{item.name}</Text>
                <Text style={[s.storefrontSub, { color: themeMode.textMuted }]} numberOfLines={1}>
                    {item.pCategory?.name || 'Category'} • {item.workExperience || 0} Yrs Exp.
                </Text>

                <View style={s.storefrontPriceRow}>
                    <View style={s.priceCapsule}>
                        <Text style={[s.storefrontPrice, { color: COLORS.primary }]}>₹{item.price}</Text>
                    </View>
                    <TouchableOpacity style={s.miniActionBtn} onPress={onEdit}>
                        <Ionicons name="pencil" size={14} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
});

// ─── Delete Confirmation Modal ────────────────────────────────────────────────
export const DeleteModal = memo(({ visible, itemName, title, onConfirm, onCancel, themeMode }) => (
    <CustomModal
        isVisible={visible}
        onBackdropPress={onCancel}
        onBackButtonPress={onCancel}
    >
        <View style={s.modalContent}>
            <View style={s.modalIconFrame}>
                <Ionicons name="trash-outline" size={32} color="#EF4444" />
            </View>
            <Text style={[s.modalTitle, { color: themeMode.textPrimary }]}>{title || "Are you sure?"}</Text>
            <Text style={[s.modalSub, { color: themeMode.textMuted }]}>
                You are about to remove <Text style={{ fontFamily: FONTS.bold, color: themeMode.textPrimary }}>{itemName}</Text>. This action cannot be undone.
            </Text>

            <View style={s.modalActionRow}>
                <TouchableOpacity
                    onPress={onCancel}
                    style={[s.modalBtn, { backgroundColor: themeMode.isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}
                >
                    <Text style={[s.modalBtnText, { color: themeMode.textPrimary }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={onConfirm}
                    style={[s.modalBtn, { backgroundColor: '#EF4444' }]}
                >
                    <Text style={[s.modalBtnText, { color: '#FFFFFF' }]}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    </CustomModal>
));

// ─── Service Status Filter ────────────────────────────────────────────────────
export const ServiceStatusFilter = memo(({ activeStatus, onStatusChange, themeMode }) => {
    const statuses = ['All', 'Approved', 'Pending', 'Rejected'];

    return (
        <View style={s.statusBar}>
            {statuses.map(status => {
                const isActive = activeStatus === status;
                return (
                    <TouchableOpacity
                        key={status}
                        onPress={() => onStatusChange(status)}
                        style={[
                            s.statusTab,
                            isActive && s.activeStatusTab,
                            {
                                backgroundColor: isActive
                                    ? (status === 'Approved' ? '#10b981' : status === 'Pending' ? '#f59e0b' : status === 'Rejected' ? '#ef4444' : COLORS.primary)
                                    : themeMode.isDark ? themeMode.card : '#F3F4F6',
                                borderColor: isActive ? 'transparent' : themeMode.isDark ? 'rgba(255,255,255,0.1)' : '#E5E7EB',
                            }
                        ]}
                    >
                        <Text style={[
                            s.statusTabText,
                            { color: isActive ? '#fff' : themeMode.textPrimary }
                        ]}>
                            {status}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
});

// ─── Service Category Filter ──────────────────────────────────────────────────
export const CategoryFilterBar = memo(({ categories, activeCategoryId, onCategoryChange, themeMode }) => {
    return (
        <View style={[s.statusBar, { marginTop: 10, paddingBottom: 15 }]}>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={[{ _id: 'All', name: 'All Categories' }, ...categories]}
                keyExtractor={item => item._id}
                renderItem={({ item }) => {
                    const isActive = activeCategoryId === item._id;
                    return (
                        <TouchableOpacity
                            onPress={() => onCategoryChange(item._id)}
                            style={[
                                s.statusTab,
                                isActive && s.activeStatusTab,
                                {
                                    backgroundColor: isActive ? COLORS.primary : themeMode.isDark ? themeMode.card : '#fff',
                                    borderWidth: 1.5,
                                    borderColor: isActive ? 'transparent' : themeMode.isDark ? 'rgba(255,255,255,0.1)' : '#E5E7EB',
                                    paddingHorizontal: 16
                                }
                            ]}
                        >
                            <Text style={[
                                s.statusTabText,
                                { color: isActive ? '#fff' : themeMode.textPrimary, fontSize: 11 }
                            ]}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    );
                }}
                contentContainerStyle={{ paddingRight: 40 }}
            />
        </View>
    );
});
