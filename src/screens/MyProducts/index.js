import React, { useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, Text, StatusBar, useColorScheme, FlatList, TouchableOpacity } from 'react-native';
import { Theme, COLORS, IMAGE_BUCKET_URL, FONTS } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { catalogStyles as s } from '../MyCatalog/components/catalogStyles';
import { CatalogHeader, CatalogFooterBtn, ProductCard, FLATLIST_PERF_PROPS } from '../MyCatalog/components/catalogComponents';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsThunk, fetchCategoriesThunk, fetchBrandsByCategoryThunk } from '../../redux/homelyx/slices/catalog/catalogSlice';
import { CategoryChipBar, FilterBottomSheet } from '../MyCatalog/components/FilterComponents';
import { ActivityIndicator } from 'react-native';

/**
 * Filtered Product Catalog Screen
 * Aesthetic: Elite 3.0 Premium Dark/Light Mode
 */
const MyProducts = ({ navigation }) => {
    // console.log("🔥 [MyProducts] Component Rendering");
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;

    const [refreshing, setRefreshing] = useState(false);

    const dispatch = useDispatch();
    const { partnerProfile } = useSelector(state => state.homelyx_auth);

    // Filter States
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('ALL');
    const [selectedDisable, setSelectedDisable] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [filterSheetVisible, setFilterSheetVisible] = useState(false);

    // Redux State
    const { categories, brands, allProducts, status, error, hasMore, isFetchingMore } = useSelector(state => state.homelyx_catalog);

    const [tempCategory, setTempCategory] = useState(null);
    const [tempStatus, setTempStatus] = useState('ALL');
    const [tempDisable, setTempDisable] = useState(false);
    const [tempBrand, setTempBrand] = useState(null);

    useEffect(() => {
        dispatch(fetchCategoriesThunk());
    }, [dispatch]);

    // Initial Fetch & Reset Fetch
    useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
        dispatch(fetchProductsThunk({
            categoryId: selectedCategory,
            brandId: selectedBrand?._id,
            status: selectedStatus,
            disable: selectedDisable,
            page: 1
        }));
    }, [dispatch, selectedCategory, selectedBrand, selectedStatus, selectedDisable]);

    const handleCategorySelect = (id) => {
        setSelectedCategory(id);
        setSelectedBrand(null);
        setTempBrand(null);
        if (id) {
            dispatch(fetchBrandsByCategoryThunk(id));
        }
    };

    const handleTempCategoryChange = (id) => {
        setTempCategory(id);
        setTempBrand(null);
    };

    const handleApplyFilters = () => {
        setSelectedCategory(tempCategory);
        setSelectedStatus(tempStatus);
        setSelectedDisable(tempDisable);
        setSelectedBrand(tempBrand);
        setFilterSheetVisible(false);
    };

    const handleResetFilters = () => {
        setTempCategory(null);
        setTempStatus('ALL');
        setTempDisable(false);
        setTempBrand(null);
        setSelectedCategory(null);
        setSelectedStatus('ALL');
        setSelectedDisable(false);
        setSelectedBrand(null);
        setFilterSheetVisible(false);
    };

    // Derived State
    const activeFilterCount = (selectedCategory ? 1 : 0) + (selectedStatus !== 'ALL' ? 1 : 0) + (selectedDisable !== false ? 1 : 0) + (selectedBrand ? 1 : 0);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setCurrentPage(1);
        dispatch(fetchProductsThunk({
            categoryId: selectedCategory,
            brandId: selectedBrand?._id,
            status: selectedStatus,
            disable: selectedDisable,
            page: 1
        })).finally(() => setRefreshing(false));
    }, [dispatch, selectedCategory, selectedBrand, selectedStatus, selectedDisable]);

    const handleLoadMore = () => {
        // Prevent loading more if we are already fetching, if there's no more data,
        // or if the first page hasn't even loaded yet (status check)
        if (!isFetchingMore && hasMore && status !== 'loading' && allProducts.length > 0) {
            const nextPage = currentPage + 1;
            setCurrentPage(nextPage);
            dispatch(fetchProductsThunk({
                categoryId: selectedCategory,
                brandId: selectedBrand?._id,
                status: selectedStatus,
                disable: selectedDisable,
                page: nextPage
            }));
        }
    };

    const renderFooter = () => {
        if (!isFetchingMore) return <View style={{ height: 100 }} />;
        return (
            <View style={{ paddingVertical: 20, alignItems: 'center', marginBottom: 100 }}>
                <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
        );
    };

    // Mapping API data to UI structure - Memoized for Performance
    const products = React.useMemo(() => {
        return allProducts.map(p => {
            const variant = p.variants?.[0] || {};
            return {
                ...p,
                id: p._id,
                name: p.title,
                brand: p.brandName || 'Unknown Brand',
                category: p.subtitle || 'General',
                totalStock: p.variants?.[0]?.stock || 0,
                variantCount: p.variants?.length || 0,
                sold: p.sold || 0,
                price: variant.price || 0,
                mrp: variant.actualPrice || 0,
                disable: p.disable || false,
                status: p.status || 'PENDING',
                image: p.thumnail ? `${IMAGE_BUCKET_URL}${p.thumnail}` : 'https://cdn-icons-png.flaticon.com/512/1047/1047461.png'
            };
        });
    }, [allProducts]);


    const renderProduct = useCallback(({ item }) => (
        <ProductCard
            item={item}
            isDark={isDark}
            themeMode={themeMode}
            onEdit={() => navigation.navigate('AddEditProduct', { product: item })}
        />
    ), [isDark, themeMode, navigation]);

    return (
        <View style={[s.maincontainer, { backgroundColor: themeMode.background }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            <CatalogHeader
                title="My Catalog"
                navigation={navigation}
                themeMode={{ ...themeMode, isDark }}
                productCount={allProducts.length}
                activeFilterCount={activeFilterCount}
                onFilterPress={() => {
                    setTempCategory(selectedCategory);
                    setTempStatus(selectedStatus);
                    setTempDisable(selectedDisable);
                    setTempBrand(selectedBrand);
                    // Ensure brands are loaded for the current category when opening sheet
                    if (selectedCategory) {
                        dispatch(fetchBrandsByCategoryThunk(selectedCategory));
                    }
                    setFilterSheetVisible(true);
                }}
            />

            <CategoryChipBar
                categories={categories}
                selectedId={selectedCategory}
                onSelect={handleCategorySelect}
                themeMode={{ ...themeMode, isDark }}
            />

            <View style={s.content}>
                <FlatList
                    data={products}
                    numColumns={2}
                    columnWrapperStyle={s.gridRow}
                    keyExtractor={item => item.id}
                    renderItem={renderProduct}
                    contentContainerStyle={products.length === 0 ? { flexGrow: 1 } : s.listContent}
                    showsVerticalScrollIndicator={false}
                    refreshing={refreshing || status === 'loading'}
                    onRefresh={onRefresh}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={renderFooter}
                    {...FLATLIST_PERF_PROPS}
                    ListEmptyComponent={
                        <View style={s.emptyHub}>
                            <View style={s.emptyIconCircle}>
                                <Ionicons name="sparkles-outline" size={64} color={COLORS.primary} />
                            </View>
                            <Text style={[s.emptyText, { color: themeMode.textPrimary }]}>Your Store is Empty</Text>
                            <Text style={[s.emptySub, { color: themeMode.textMuted }]}>
                                Build your premium catalog by adding your first product. Click the button below to get started!
                            </Text>
                        </View>
                    }
                />
            </View>

            <CatalogFooterBtn
                label="Add New Product"
                onPress={() => navigation.navigate('AddEditProduct')}
                themeMode={themeMode}
            />

            {/* Premium Filter Sheet — brands managed internally */}
            <FilterBottomSheet
                visible={filterSheetVisible}
                onClose={() => setFilterSheetVisible(false)}
                themeMode={{ ...themeMode, isDark }}
                categories={categories}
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

export default MyProducts;
