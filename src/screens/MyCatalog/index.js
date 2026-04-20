import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, FlatList } from 'react-native';
import { COLORS, FONTS } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { catalogStyles as s } from './components/catalogStyles';
import {
    CatalogHeader, CatalogFooterBtn, DeleteModal,
    ProductCard, ServiceCard, FLATLIST_PERF_PROPS,
    ServiceStatusFilter, CategoryFilterBar
} from './components/catalogComponents';
import { CategoryChipBar, FilterBottomSheet } from './components/FilterComponents';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchProductsThunk,
    fetchPartnerCategoriesThunk,
    fetchPartnerServicesThunk,
    fetchAllBrandsThunk,
    fetchCategoriesThunk,
} from '../../redux/homelyx/slices/catalog/catalogSlice';
import { useTheme } from '../../utils/useTheme';

const IMAGE_BASE_URL = 'https://satyakabir-bucket.sgp1.digitaloceanspaces.com/';

const MyCatalog = ({ navigation, route }) => {
    const { isDark, themeMode } = useTheme();
    const [activeTab, setActiveTab] = useState(route.params?.initialTab || 'products');
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    const dispatch = useDispatch();
    const authState = useSelector(state => state.homelyx_auth);
    const catalogState = useSelector(state => state.homelyx_catalog);

    const { partnerProfile } = authState;
    const {
        allProducts,
        partnerServices,
        partnerCategories,
        categories,
        allBrands,
        status,
    } = catalogState;

    // ── Services filters ────────────────────────────────────────────────────
    const [activeStatus, setActiveStatus] = useState('All');
    const [activeCategoryId, setActiveCategoryId] = useState('All');

    // ── Product filters (applied) ───────────────────────────────────────────
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('ALL');
    const [selectedDisable, setSelectedDisable] = useState(false);

    // ── Bottom sheet temp filters ───────────────────────────────────────────
    const [filterSheetVisible, setFilterSheetVisible] = useState(false);
    const [tempCategory, setTempCategory] = useState(null);
    const [tempBrand, setTempBrand] = useState(null);
    const [tempStatus, setTempStatus] = useState('ALL');
    const [tempDisable, setTempDisable] = useState(false);

    // ── Active filter count for badge ───────────────────────────────────────
    const activeFilterCount =
        (selectedCategory ? 1 : 0) +
        (selectedBrand ? 1 : 0) +
        (selectedStatus !== 'ALL' ? 1 : 0) +
        (selectedDisable !== false ? 1 : 0);

    // ── On mount: load categories + all brands ──────────────────────────────
    useEffect(() => {
        dispatch(fetchCategoriesThunk());
        dispatch(fetchPartnerCategoriesThunk());
        dispatch(fetchAllBrandsThunk(null)); // all brands on mount
    }, [dispatch]);

    // ── When temp category changes in sheet → refresh brand list ────────────
    const handleTempCategoryChange = (id) => {
        setTempCategory(id);
        setTempBrand(null);
        dispatch(fetchAllBrandsThunk(id || null));
    };

    // ── Apply filters ───────────────────────────────────────────────────────
    const handleApplyFilters = () => {
        setSelectedCategory(tempCategory);
        setSelectedBrand(tempBrand);
        setSelectedStatus(tempStatus);
        setSelectedDisable(tempDisable);
        setFilterSheetVisible(false);
    };

    const handleResetFilters = () => {
        setTempCategory(null);
        setTempBrand(null);
        setTempStatus('ALL');
        setTempDisable(false);
        setSelectedCategory(null);
        setSelectedBrand(null);
        setSelectedStatus('ALL');
        setSelectedDisable(false);
        dispatch(fetchAllBrandsThunk(null));
        setFilterSheetVisible(false);
    };

    // ── Re-fetch products when applied filters change ───────────────────────
    useEffect(() => {
        const filters = { page: 1 };
        if (selectedCategory) filters.categoryId = selectedCategory;
        if (selectedBrand) filters.brandId = selectedBrand._id;
        if (selectedStatus && selectedStatus !== 'ALL') filters.status = selectedStatus;
        if (selectedDisable !== false && selectedDisable !== 'ALL') filters.disable = selectedDisable;
        dispatch(fetchProductsThunk(filters));
    }, [selectedCategory, selectedBrand, selectedStatus, selectedDisable, dispatch]);

    // ── Services ────────────────────────────────────────────────────────────
    useEffect(() => {
        const pid = partnerProfile?._id || partnerProfile?.id;
        if (pid && activeTab === 'services') {
            dispatch(fetchPartnerServicesThunk({
                partnerProfileId: pid,
                status: activeStatus === 'All' ? undefined : activeStatus.toLowerCase(),
                categoryId: activeCategoryId === 'All' ? undefined : activeCategoryId
            }));
        }
    }, [dispatch, partnerProfile?._id, partnerProfile?.id, activeTab, activeStatus, activeCategoryId]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        if (activeTab === 'products') {
            const filters = { page: 1 };
            if (selectedCategory) filters.categoryId = selectedCategory;
            if (selectedBrand) filters.brandId = selectedBrand._id;
            if (selectedStatus !== 'ALL') filters.status = selectedStatus;
            if (selectedDisable !== false && selectedDisable !== 'ALL') filters.disable = selectedDisable;
            dispatch(fetchProductsThunk(filters)).finally(() => setRefreshing(false));
        } else {
            const pid = partnerProfile?._id || partnerProfile?.id;
            dispatch(fetchPartnerServicesThunk({
                partnerProfileId: pid,
                status: activeStatus === 'All' ? undefined : activeStatus.toLowerCase(),
                categoryId: activeCategoryId === 'All' ? undefined : activeCategoryId
            })).finally(() => setRefreshing(false));
        }
    }, [dispatch, partnerProfile?._id, activeTab, activeStatus, activeCategoryId, selectedCategory, selectedBrand, selectedStatus, selectedDisable]);

    const products = allProducts.map(p => ({
        ...p,
        id: p._id,
        name: p.title,
        brand: p.brandName,
        category: p.subtitle || 'Product',
        totalStock: p.stock,
        image: p.thumnail ? `${IMAGE_BASE_URL}${p.thumnail}` : 'https://cdn-icons-png.flaticon.com/512/1047/1047461.png'
    }));

    const handleDelete = useCallback(() => {
        setShowDeleteModal(false);
        setItemToDelete(null);
    }, []);

    const confirmDelete = useCallback((item) => {
        setItemToDelete(item);
        setShowDeleteModal(true);
    }, []);

    const renderProduct = useCallback(({ item }) => (
        <ProductCard
            item={item}
            isDark={isDark}
            themeMode={themeMode}
            onEdit={() => navigation.navigate('AddEditProduct', { product: item })}
            onDelete={() => confirmDelete(item)}
        />
    ), [isDark, themeMode, navigation, confirmDelete]);

    const renderService = useCallback(({ item }) => (
        <ServiceCard
            item={item}
            isDark={isDark}
            themeMode={themeMode}
            onEdit={() => navigation.navigate('AddEditService', { service: item })}
            onDelete={() => confirmDelete(item)}
        />
    ), [isDark, themeMode, navigation, confirmDelete]);

    return (
        <View style={[s.maincontainer, { backgroundColor: themeMode.background }]}>
            <StatusBar backgroundColor={themeMode.background} barStyle={isDark ? 'light-content' : 'dark-content'} />

            <CatalogHeader
                title={activeTab === 'products' ? 'My Products' : 'My Services'}
                navigation={navigation}
                themeMode={{ ...themeMode, isDark }}
                productCount={activeTab === 'products' ? products.length : partnerServices?.length}
                activeFilterCount={activeTab === 'products' ? activeFilterCount : 0}
                onFilterPress={activeTab === 'products' ? () => {
                    setTempCategory(selectedCategory);
                    setTempBrand(selectedBrand);
                    setTempStatus(selectedStatus);
                    setTempDisable(selectedDisable);
                    // Reload brands for current category when opening sheet
                    dispatch(fetchAllBrandsThunk(selectedCategory || null));
                    setFilterSheetVisible(true);
                } : undefined}
            />

            <View style={[s.content, { backgroundColor: themeMode.background }]}>
                {/* ── Segmented Tab ── */}
                <View style={[styles.tabContainer, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'products' && styles.activeTab]}
                        onPress={() => setActiveTab('products')}
                    >
                        <Text style={[styles.tabText, { color: activeTab === 'products' ? '#FFFFFF' : themeMode.textMuted }]}>Products</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'services' && styles.activeTab]}
                        onPress={() => setActiveTab('services')}
                    >
                        <Text style={[styles.tabText, { color: activeTab === 'services' ? '#FFFFFF' : themeMode.textMuted }]}>Services</Text>
                    </TouchableOpacity>
                </View>

                {/* ── Category Chip Bar (Products only) ── */}
                {activeTab === 'products' && (
                    <CategoryChipBar
                        categories={categories || []}
                        selectedId={selectedCategory}
                        onSelect={(id) => {
                            setSelectedCategory(id);
                            setSelectedBrand(null);
                            dispatch(fetchAllBrandsThunk(id || null));
                        }}
                        themeMode={{ ...themeMode, isDark }}
                    />
                )}

                {/* ── Services Filters ── */}
                {activeTab === 'services' && (
                    <View style={{ marginTop: 15, backgroundColor: themeMode.background }}>
                        <ServiceStatusFilter
                            activeStatus={activeStatus}
                            onStatusChange={setActiveStatus}
                            themeMode={themeMode}
                        />
                        <CategoryFilterBar
                            categories={partnerCategories}
                            activeCategoryId={activeCategoryId}
                            onCategoryChange={setActiveCategoryId}
                            themeMode={themeMode}
                        />
                    </View>
                )}

                <FlatList
                    data={activeTab === 'products' ? products : partnerServices}
                    numColumns={2}
                    columnWrapperStyle={s.gridRow}
                    keyExtractor={item => item._id || item.id}
                    renderItem={activeTab === 'products' ? renderProduct : renderService}
                    contentContainerStyle={[s.listContent, { backgroundColor: themeMode.background, paddingTop: 10 }]}
                    showsVerticalScrollIndicator={false}
                    refreshing={refreshing || status === 'loading'}
                    onRefresh={onRefresh}
                    {...FLATLIST_PERF_PROPS}
                    ListEmptyComponent={
                        <View style={s.emptyHub}>
                            <Ionicons name="cube-outline" size={60} color={themeMode.textMuted} />
                            <Text style={[s.emptyText, { color: themeMode.textMuted }]}>No {activeTab} added yet</Text>
                        </View>
                    }
                />
            </View>

            <CatalogFooterBtn
                label={`Add New ${activeTab === 'products' ? 'Product' : 'Service'}`}
                onPress={() => navigation.navigate(activeTab === 'products' ? 'AddEditProduct' : 'AddEditService')}
                themeMode={themeMode}
            />

            <DeleteModal
                visible={showDeleteModal}
                itemName={itemToDelete?.name}
                title="Remove Item?"
                onConfirm={handleDelete}
                onCancel={() => setShowDeleteModal(false)}
                themeMode={themeMode}
            />

            {/* ── Filter Bottom Sheet (Products) — brands managed internally ── */}
            <FilterBottomSheet
                visible={filterSheetVisible}
                onClose={() => setFilterSheetVisible(false)}
                themeMode={{ ...themeMode, isDark }}
                categories={categories || []}
                selectedCategory={tempCategory}
                onCategoryChange={handleTempCategoryChange}
                selectedStatus={tempStatus}
                onStatusChange={setTempStatus}
                selectedDisable={tempDisable}
                onDisableChange={setTempDisable}
                selectedBrand={tempBrand}
                onBrandChange={setTempBrand}
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    tabContainer: {
        flexDirection: 'row',
        height: 53,
        borderRadius: 14,
        padding: 5,
        marginHorizontal: 16,
        marginTop: 10,
        elevation: 0
    },
    tab: { flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 10 },
    activeTab: { backgroundColor: COLORS.primary, elevation: 0 },
    tabText: { fontSize: 14, fontFamily: FONTS.bold },
});

export default MyCatalog;
