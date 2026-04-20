import React, { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import {
    View, Text, StyleSheet, StatusBar, TouchableOpacity,
    useColorScheme, ScrollView, KeyboardAvoidingView,
    Platform, Image, SafeAreaView
} from 'react-native';
import { COLORS, Theme, FONTS, IMAGE_BUCKET_URL } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import InputText from '../../component/InputText';
import Cartbtn from '../../component/Cartbtn';
import { SectionCard, DropdownField, ChipGroup, VariantItem, DataSelectionModal, SuccessStatusModal, MediaGallery, SpecificationGroup } from './components/CatalogFormComponents';
import { formStyles as fs } from './components/formStyles';
import AppHeader from '../../component/AppHeader';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoriesThunk, fetchBrandsByCategoryThunk, createProductThunk, fetchProductDetailThunk, updateProductThunk, resetCatalogStatus, fetchCategorySizesThunk } from '../../redux/homelyx/slices/catalog/catalogSlice';
import { RNToasty } from 'react-native-toasty';

// const CATEGORIES = ['Grocery', 'Electronics', 'Clothing', 'Plumbing', 'Painting', 'Cleaning', 'Electrical', 'Home Decor'];
// const UNITS = ['Pack', 'Liter', 'Gram', 'Inches', 'ML', 'Kg', 'Dozen', 'Box'];
// const TAX_OPTIONS = ['0% GST', '5% GST', '12% GST', '18% GST', '28% GST'];
// const BRAND_MAP = {
//     'Grocery': ['Fortune', 'Dhara', 'Saffola', 'Tata'],
//     'Electronics': ['Samsung', 'LG', 'Sony', 'Boat'],
//     'Clothing': ['Levis', 'Puma', 'Raymond'],
// };

const AddEditProduct = ({ navigation, route }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const editingProduct = route.params?.product;
    const scrollRef = useRef(null);
    const dispatch = useDispatch();
    const pendingCategoryFetchRef = useRef(null);

    // console.log("editingProduct", editingProduct)

    // badge: avoid noisy logging in production

    const { categories, brands, status, error, selectedProductDetail, categorySizes } = useSelector(state => state.homelyx_catalog);

    // Memoized option arrays to avoid recreating on every render
    const categoryOptions = useMemo(() => Array.isArray(categories) ? categories.map(c => ({ label: c.name, value: c._id })) : [], [categories]);
    const brandOptions = useMemo(() => Array.isArray(brands) ? brands.map(b => ({ label: b.name, value: b._id })) : [], [brands]);

    // ─── Grouped Form States ───
    const [formData, setFormData] = useState({
        name: editingProduct?.name || '',
        subtitle: editingProduct?.subtitle || '',
        category: editingProduct?.category || '',
        categoryId: editingProduct?.categoryId || '',
        desc: editingProduct?.description || editingProduct?.desc || '',
        // taxSlab: editingProduct?.taxSlab || '18% GST',
        brand: editingProduct?.brand || '',
        brandId: editingProduct?.brandId || '',
        warrantyDays: editingProduct?.warranty?.toString() || editingProduct?.specs?.warrantyDays || '',
        // metaTitle: editingProduct?.meta?.title || editingProduct?.metaTitle || '',
        // metaDesc: editingProduct?.meta?.description || editingProduct?.metaDesc || '',
        time: editingProduct?.time?.toString() || '',
        sku: editingProduct?.sku?.toString() || '',
        returnInDays: editingProduct?.returnInDays?.toString() || '',
    });

    const [images, setImages] = useState({
        master: editingProduct?.image || (editingProduct?.thumnail ? `${IMAGE_BUCKET_URL}${editingProduct.thumnail}` : null),
        slides: editingProduct?.slides || []
    });

    const [arrays, setArrays] = useState({
        features: Array.isArray(editingProduct?.features) ? editingProduct.features : [],
        // metaKeywords: Array.isArray(editingProduct?.metaKeywords) ? editingProduct.metaKeywords : (Array.isArray(editingProduct?.meta?.keywords) ? editingProduct.meta.keywords : []),
        highlights: Array.isArray(editingProduct?.highlights) ? editingProduct.highlights : (typeof editingProduct?.highlights === 'string' ? editingProduct.highlights.split(', ') : []),
        specifications: Array.isArray(editingProduct?.specifications) ? editingProduct.specifications : []
    });

    const [variants, setVariants] = useState(editingProduct?.variants ? editingProduct.variants.map(v => ({
        ...v,
        id: v._id || Date.now().toString() + Math.random(),
        stock: v.stock?.toString() || ''
    })) : [{
        id: Date.now().toString(), unit: 'Pack', value: '', mrp: '', discount: '', price: '', stock: ''
    }]);

    const [availableUnits, setAvailableUnits] = useState(['Pack', 'Liter', 'Gram', 'Inches', 'ML', 'Kg', 'Dozen', 'Box']);

    const [errors, setErrors] = useState({});
    const [modalConfig, setModalConfig] = useState({ visible: false, title: '', data: [], type: '', varId: null });
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        dispatch(fetchCategoriesThunk());
        // Fetch detailed product info if editing
        if (editingProduct?._id) {
            dispatch(fetchProductDetailThunk(editingProduct._id));
        }

        return () => {
            if (pendingCategoryFetchRef.current) {
                clearTimeout(pendingCategoryFetchRef.current);
                pendingCategoryFetchRef.current = null;
            }
        };
    }, [dispatch, editingProduct?._id]);

    // Keep availableUnits in sync with Redux categorySizes cache
    useEffect(() => {
        const catId = formData.categoryId;
        if (!catId) return;

        const sizesFromStore = categorySizes?.[catId];
        if (Array.isArray(sizesFromStore) && sizesFromStore.length) {
            setAvailableUnits(sizesFromStore);
        } else {
            // Fire-and-forget fetch to populate store; don't await here to avoid blocking UI
            dispatch(fetchCategorySizesThunk(catId)).catch(() => { /* swallow */ });
            // Immediately fall back to default units so UI feels responsive
            setAvailableUnits(['Pack', 'Liter', 'Gram', 'Inches', 'ML', 'Kg', 'Dozen', 'Box']);
        }
    }, [formData.categoryId, categorySizes, dispatch]);

    // When availableUnits updates, ensure existing variants pick the first available unit
    useEffect(() => {
        if (!Array.isArray(availableUnits) || availableUnits.length === 0) return;

        setVariants(prev => prev.map(v => {
            // If current unit is missing or not present in availableUnits, set to first available
            if (!v.unit || !availableUnits.includes(v.unit)) {
                return { ...v, unit: availableUnits[0] };
            }
            return v;
        }));
    }, [availableUnits]);

    // Handle incoming detailed data
    useEffect(() => {
        if (selectedProductDetail && editingProduct?._id === selectedProductDetail._id) {
            // console.log("🔄 [AddEditProduct] Syncing Detail Data...");

            // Sync Form Data
            setFormData(prev => ({
                ...prev,
                name: selectedProductDetail.title || prev.name,
                subtitle: selectedProductDetail.subtitle || prev.subtitle,
                desc: selectedProductDetail.description || prev.desc,
                brand: selectedProductDetail.brandName || prev.brand,
                brandId: selectedProductDetail.brandId || prev.brandId,
                warrantyDays: selectedProductDetail.warranty?.toString() || prev.warrantyDays,
                time: selectedProductDetail.time?.toString() || prev.time,
                sku: selectedProductDetail.sku?.toString() || prev.sku,
                // metaTitle: selectedProductDetail.meta?.title || prev.metaTitle,
                // metaDesc: selectedProductDetail.meta?.description || prev.metaDesc,
                returnInDays: selectedProductDetail.returnInDays?.toString() || prev.returnInDays,
            }));

            // Sync Category & Trigger Brand Fetch
            if (selectedProductDetail.categoryId) {
                setFormData(prev => ({ ...prev, categoryId: selectedProductDetail.categoryId }));
                const cat = categories.find(c => c._id === selectedProductDetail.categoryId);
                if (cat) {
                    setFormData(prev => ({ ...prev, category: cat.name }));
                }
                dispatch(fetchBrandsByCategoryThunk(selectedProductDetail.categoryId));
                // fetch category sizes for existing product via redux thunk
                (async () => {
                    const action = await dispatch(fetchCategorySizesThunk(selectedProductDetail.categoryId));
                    if (fetchCategorySizesThunk.fulfilled.match(action) && action.payload?.sizes) {
                        setAvailableUnits(action.payload.sizes);
                    }
                })();
            }

            // Sync Images
            setImages(prev => ({
                ...prev,
                master: selectedProductDetail.thumnail ? `${IMAGE_BUCKET_URL}${selectedProductDetail.thumnail}` : prev.master,
                slides: (selectedProductDetail.images || [])
                    .filter(img => img && img.url)
                    .map(img => `${IMAGE_BUCKET_URL}${img.url}`) || prev.slides
            }));

            // Sync Arrays with robust handling
            setArrays({
                features: Array.isArray(selectedProductDetail.features) ? selectedProductDetail.features : [],
                // metaKeywords: Array.isArray(selectedProductDetail.meta?.keywords) ? selectedProductDetail.meta.keywords : [],
                highlights: Array.isArray(selectedProductDetail.highlights) ? selectedProductDetail.highlights : (typeof selectedProductDetail.highlights === 'string' ? selectedProductDetail.highlights.split(', ') : []),
                specifications: Array.isArray(selectedProductDetail.specifications) ? selectedProductDetail.specifications : []
            });

            // Sync Variants with smart size splitting
            if (selectedProductDetail.variants) {
                setVariants(selectedProductDetail.variants.map(v => {
                    let val = '';
                    let unt = 'kg'; // default

                    if (v.size) {
                        // Extract numeric value and unit (handle both "5 Liter" and "5Liter")
                        const match = v.size.match(/^([\d.]+)\s*(.*)$/);
                        if (match) {
                            val = match[1];
                            unt = match[2] || unt;
                        } else {
                            unt = v.size;
                        }
                    }

                    return {
                        ...v,
                        id: v._id || Date.now().toString() + Math.random(),
                        value: val,
                        unit: unt,
                        stock: v.stock?.toString() || ''
                    };
                }));
            }
        }
    }, [selectedProductDetail, editingProduct?._id]);

    useEffect(() => {
        if (status === 'succeeded' && showSuccess) {
            // Success logic is handled in handleSave but this is a backup
        }
        if (status === 'failed' && error) {
            RNToasty.Error({ title: error });
            dispatch(resetCatalogStatus());
        }
    }, [status, error, showSuccess, dispatch]);

    // ─── Handlers ───
    const handleChange = useCallback((field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setErrors(prev => ({ ...prev, [field]: null }));
    }, []);

    const handleArrayAdd = useCallback((type, value) => {
        if (type === 'specifications') {
            setArrays(prev => ({ ...prev, specifications: [...prev.specifications, value] }));
        } else {
            setArrays(prev => prev[type].includes(value) ? prev : { ...prev, [type]: [...prev[type], value] });
        }
    }, []);

    const handleArrayRemove = useCallback((type, index) => {
        setArrays(prev => ({ ...prev, [type]: prev[type].filter((_, i) => i !== index) }));
    }, []);

    const calculatePrice = (mrp, discount) => {
        if (!mrp) return '';
        if (!discount || isNaN(discount)) return String(mrp);
        const res = parseFloat(mrp) - (parseFloat(mrp) * parseFloat(discount) / 100);
        return res.toFixed(2).replace(/\.00$/, '');
    };

    const calculateDiscount = (mrp, price) => {
        if (!mrp || !price || isNaN(mrp) || isNaN(price)) return '';
        const m = parseFloat(mrp);
        const p = parseFloat(price);
        if (m === 0) return '0';
        const disc = ((m - p) / m) * 100;
        return disc > 0 ? disc.toFixed(1).replace(/\.0$/, '') : '0';
    };

    const updateVariant = useCallback((id, field, val) => {
        setVariants(prev => prev.map(v => {
            if (v.id !== id) return v;
            let updated = { ...v, [field]: val };

            // Logic: 
            // 1. If MRP changes -> Update Price using existing Discount
            // 2. If Discount changes -> Update Price
            // 3. If Price changes -> Update Discount
            if (field === 'mrp' || field === 'discount') {
                updated.price = calculatePrice(updated.mrp, updated.discount);
            } else if (field === 'price') {
                updated.discount = calculateDiscount(updated.mrp, updated.price);
            }

            return updated;
        }));
    }, []);

    const handleSave = async () => {
        let newErrors = {};
        const variantErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Product Title is required';
        if (!formData.subtitle.trim()) newErrors.subtitle = 'Subtitle is required';
        if (!formData.desc.trim()) newErrors.desc = 'Description is required';
        if (!formData.categoryId) newErrors.category = 'Category is required';
        if (!formData.brandId) newErrors.brand = 'Brand is required';
        if (!images.master) {
            newErrors.masterImage = 'Thumbnail Image is required';
        }

        // Highlights required
        if (!Array.isArray(arrays.highlights) || arrays.highlights.length === 0) {
            newErrors.highlights = 'Add at least one highlight';
        }

        // Validate mandatory numeric fields
        if (!formData.warrantyDays) newErrors.warrantyDays = 'Warranty is required';
        else if (isNaN(Number(formData.warrantyDays))) newErrors.warrantyDays = 'Invalid number';

        if (!formData.time) newErrors.time = 'Delivery time is required';
        if (!formData.sku) newErrors.sku = 'SKU is required';

        if (!formData.returnInDays) newErrors.returnInDays = 'Return policy is required';
        else if (isNaN(Number(formData.returnInDays))) newErrors.returnInDays = 'Invalid number';

        // Validate variants
        variants.forEach(v => {
            const ve = {};
            const mrp = v.mrp?.toString().trim();
            const price = v.price?.toString().trim();
            const stock = v.stock?.toString().trim();
            const val = v.value?.toString().trim();

            if (!val || isNaN(Number(val)) || Number(val) <= 0) ve.value = 'Qty is required';
            if (!mrp || isNaN(Number(mrp)) || Number(mrp) <= 0) ve.mrp = 'MRP is required';
            if (!price || isNaN(Number(price)) || Number(price) <= 0) ve.price = 'Selling Price is required';
            if (!ve.price && !ve.mrp && Number(price) > Number(mrp)) ve.price = 'Selling Price must be ≤ MRP';
            if (stock === '' || isNaN(Number(stock)) || Number(stock) < 0) ve.stock = 'Stock Qty is required';

            if (Object.keys(ve).length) variantErrors[v.id] = ve;
        });

        if (Object.keys(variantErrors).length) newErrors.variants = variantErrors;

        // Require at least one feature, highlight, specification and one slide image
        if (!Array.isArray(arrays.features) || arrays.features.length === 0) newErrors.features = 'Add at least one feature';
        if (!Array.isArray(arrays.specifications) || arrays.specifications.length === 0) newErrors.specifications = 'Add at least one specification';
        if (!Array.isArray(images.slides) || images.slides.length === 0) newErrors.slides = 'Add at least one product image';

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            const body = new FormData();

            // Basic Info
            body.append('title', formData.name);
            body.append('subtitle', formData.subtitle);
            body.append('description', formData.desc);
            body.append('categoryId', formData.categoryId);
            body.append('brandId', formData.brandId);
            body.append('brandName', formData.brand);
            // body.append('taxId', formData.taxSlab); // Currently mapping name, adjust if ID is found
            body.append('warranty', formData.warrantyDays);
            body.append('time', formData.time);
            body.append('sku', formData.sku);
            body.append('returnInDays', formData.returnInDays);

            // Specifications as objects
            arrays.specifications.forEach((spec, index) => {
                body.append(`specifications[${index}][key]`, spec.key);
                body.append(`specifications[${index}][value]`, spec.value);
            });

            body.append('stock', String(variants.reduce((acc, v) => acc + (parseInt(v.stock) || 0), 0)));
            body.append('sold', '0');

            // SEO Meta (disabled)
            // body.append('meta[title]', formData.metaTitle);
            // body.append('meta[description]', formData.metaDesc);
            // arrays.metaKeywords.forEach((kw) => {
            //     body.append('meta[keywords][]', kw);
            // });

            // Features & Highlights
            arrays.features.forEach((f, index) => {
                body.append(`features[${index}]`, f);
            });
            arrays.highlights.forEach((h, index) => {
                body.append(`highlights[${index}]`, h);
            });

            // Variants
            variants.forEach((v, index) => {
                // Fix for size formatting: Add a space between value and unit
                const size = (v.value || '') + (v.value && v.unit ? ' ' : '') + (v.unit || '');
                body.append(`variants[${index}][size]`, size);
                // Also send explicit value/unit fields so backend can parse separately
                body.append(`variants[${index}][value]`, v.value || '');
                body.append(`variants[${index}][unit]`, v.unit || '');
                body.append(`variants[${index}][mrp]`, v.mrp);
                body.append(`variants[${index}][discount]`, v.discount);
                body.append(`variants[${index}][stock]`, v.stock);
            });

            // Images Mapping - Intelligent handling for Update vs Create
            const IMAGE_BASE = 'https://satyakabir-bucket.sgp1.digitaloceanspaces.com/';

            // Master Image (Thumbnail)
            if (images.master.startsWith('http')) {
                // If it's an existing image, send only the path part or the full URL as per backend requirement
                // Based on log, it seems backend might want the path part
                const path = images.master.replace(IMAGE_BASE, '');
                body.append('thumnail', path);
            } else {
                body.append('thumnail', {
                    uri: images.master,
                    name: 'thumbnail.jpg',
                    type: 'image/jpeg'
                });
            }

            // Slide images
            images.slides.forEach((uri, index) => {
                if (uri.startsWith('http')) {
                    const path = uri.replace(IMAGE_BASE, '');
                    body.append('images', path);
                } else {
                    body.append('images', {
                        uri: uri,
                        name: `product_image_${index}.jpg`,
                        type: 'image/jpeg'
                    });
                }
            });

            const resultAction = editingProduct?._id
                ? await dispatch(updateProductThunk({ productId: editingProduct._id, formData: body }))
                : await dispatch(createProductThunk(body));

            const isFulfilled = editingProduct?._id
                ? updateProductThunk.fulfilled.match(resultAction)
                : createProductThunk.fulfilled.match(resultAction);

            if (isFulfilled) {
                setShowSuccess(true);
            }
        } else {
            // Show inline errors only (no toasts). Scroll to top so user sees them.
            scrollRef.current?.scrollTo({ y: 0, animated: true });
        }
    };

    const openPicker = useCallback((type, title, data, varId = null) => {
        const modalData = type === 'unit' ? availableUnits : data;
        setModalConfig({ visible: true, title, data: modalData, type, varId });
    }, [availableUnits]);

    const handleSelect = async (val) => {
        const { type, varId } = modalConfig;
        if (type === 'category') {
            const selectedCat = categories.find(c => c._id === val);
            handleChange('category', selectedCat?.name || '');
            handleChange('categoryId', val);
            handleChange('brand', '');
            handleChange('brandId', '');

            // Close modal immediately to allow closing animation to run
            setModalConfig(prev => ({ ...prev, visible: false }));

            // Debounce network work slightly to allow modal close animation
            // and avoid firing duplicate fetches if user quickly reopens selection.
            if (pendingCategoryFetchRef.current) clearTimeout(pendingCategoryFetchRef.current);
            pendingCategoryFetchRef.current = setTimeout(() => {
                // Skip if category didn't actually change
                if (val && val !== formData.categoryId) {
                    dispatch(fetchBrandsByCategoryThunk(val));
                    dispatch(fetchCategorySizesThunk(val));
                }
                pendingCategoryFetchRef.current = null;
            }, 100);

            return;
        }
        else if (type === 'brand') {
            const selectedBrand = brands.find(b => b._id === val);
            handleChange('brand', selectedBrand?.name || '');
            handleChange('brandId', val);
        }
        else if (type === 'tax') handleChange('taxSlab', val);
        else if (type === 'unit' && varId) updateVariant(varId, 'unit', val);
        setModalConfig(prev => ({ ...prev, visible: false }));
    };

    const pickMasterImage = () => {
        ImagePicker.openPicker({
            cropping: true,
            freeStyleCropEnabled: true,
            mediaType: 'photo'
        }).then(img => setImages(prev => ({ ...prev, master: img.path }))).catch(() => { });
    };

    const pickSlides = async () => {
        try {
            const pics = await ImagePicker.openPicker({ multiple: true, maxFiles: 10 });
            setImages(prev => ({ ...prev, slides: [...prev.slides, ...pics.map(p => p.path)].slice(0, 10) }));
        } catch (e) { /* ignore user cancel or errors quietly */ }
    };

    const removeSlide = (index) => {
        setImages(prev => ({ ...prev, slides: prev.slides.filter((_, i) => i !== index) }));
    };

    const stylesConfig = {
        cardBg: isDark ? '#1C1C1E' : '#FFFFFF',
        border: isDark ? 'rgba(255,255,255,0.09)' : '#E5E7EB',
        muted: themeMode.textMuted,
        primary: COLORS.primary,
        textMain: themeMode.textPrimary,
        isDark, themeMode
    };

    return (
        <View style={[styles.root, { backgroundColor: themeMode.background }]}>
            <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <AppHeader title={editingProduct ? 'Edit Product' : 'Add New Product'} />

                <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

                    {/* ── Basic Info ── */}
                    <SectionCard title="Basic Information" icon="information-circle-outline" {...stylesConfig}>
                        <InputText label="Product Title *" placeholder="E.g. Premium Mustard Oil" value={formData.name} onChangeText={v => handleChange('name', v)} errorMsg={errors.name} inputStyle={styles.fixedHeightInput} containerStyle={styles.inputSpacing} />
                        <InputText label="Subtitle *" placeholder="E.g. Organic, Cold Pressed" value={formData.subtitle} onChangeText={v => handleChange('subtitle', v)} errorMsg={errors.subtitle} inputStyle={styles.fixedHeightInput} containerStyle={styles.inputSpacing} />
                        <InputText label="Description *" placeholder="Describe your product details here..." multiline value={formData.desc} onChangeText={v => handleChange('desc', v)} errorMsg={errors.desc} inputStyle={styles.textArea} containerStyle={styles.inputSpacing} />

                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <DropdownField label="Category *" value={formData.category} onPress={() => openPicker('category', 'Select Category', categoryOptions)} errorMsg={errors.category} {...stylesConfig} />
                            </View>
                            <View style={styles.gridColRight}>
                                <DropdownField label="Brand *" value={formData.brand} disabled={!formData.categoryId} onPress={() => openPicker('brand', 'Select Brand', brandOptions)} errorMsg={errors.brand} {...stylesConfig} />
                            </View>
                        </View>

                        <View style={styles.gridRow}>
                            {/* <View style={styles.gridColLeft}>
                                <DropdownField label="Tax Slab" value={formData.taxSlab} onPress={() => openPicker('tax', 'Select Tax', TAX_OPTIONS)} {...stylesConfig} />
                            </View> */}
                            <View style={styles.gridColRight}>
                                <InputText label="Warranty (Years) *" placeholder="1" keyboardType="numeric" value={formData.warrantyDays} onChangeText={v => handleChange('warrantyDays', v)} errorMsg={errors.warrantyDays} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
                            </View>
                        </View>

                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <InputText label="Delivery Time *" placeholder="E.g. 3-5 days" value={formData.time} onChangeText={v => handleChange('time', v)} errorMsg={errors.time} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
                            </View>
                            <View style={styles.gridColRight}>
                                <InputText label="SKU / Item Code *" placeholder="SKU123" value={formData.sku} onChangeText={v => handleChange('sku', v)} errorMsg={errors.sku} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
                            </View>
                        </View>

                        <View style={{ height: 16 }} />
                        <InputText label="Return Policy (Days) *" placeholder="7" keyboardType="numeric" value={formData.returnInDays} onChangeText={v => handleChange('returnInDays', v)} errorMsg={errors.returnInDays} inputStyle={styles.fixedHeightInput} containerStyle={styles.noMargin} />
                    </SectionCard>

                    {/* ── Product Images ── */}
                    <SectionCard title="Product Images" icon="image-outline" {...stylesConfig}>
                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <Text style={[styles.labeltext, { color: stylesConfig.muted }]}>Thumbnail Image *</Text>
                                <TouchableOpacity style={[styles.assetPicker, { borderColor: stylesConfig.border }]} onPress={pickMasterImage}>
                                    {images.master ? <Image source={{ uri: images.master }} style={styles.fullImg} /> : <View style={styles.pickerInner}><Ionicons name="image-outline" size={24} color={stylesConfig.primary} /><Text style={[styles.pickerBtnText, { color: stylesConfig.primary }]}>Main View</Text></View>}
                                </TouchableOpacity>
                                {errors.masterImage && (
                                    <Text style={{ color: '#ef4444', marginLeft: 6, marginTop: 6 }}>{errors.masterImage}</Text>
                                )}
                            </View>
                            <View style={styles.gridColRight}>
                                <Text style={[styles.labeltext, { color: stylesConfig.muted }]}>Other Images</Text>
                                <TouchableOpacity style={[styles.assetPicker, { borderColor: stylesConfig.border }]} onPress={pickSlides}>
                                    <View style={styles.pickerInner}><Ionicons name="images-outline" size={24} color={stylesConfig.muted} /><Text style={[styles.pickerBtnText, { color: stylesConfig.muted }]}>Choose Files</Text></View>
                                </TouchableOpacity>
                                {errors.slides && (
                                    <Text style={{ color: '#ef4444', marginLeft: 6, marginTop: 6 }}>{errors.slides}</Text>
                                )}
                            </View>
                        </View>
                        <MediaGallery data={images.slides} onRemove={removeSlide} isDark={isDark} />
                    </SectionCard>

                    {/* ── Variants ── */}
                    <SectionCard title="Pricing & Variants" icon="pricetag-outline" {...stylesConfig}>
                        {variants.map((v, index) => (
                            <VariantItem
                                key={v.id} variant={v} index={index}
                                totalVariants={variants.length}
                                updateVariant={updateVariant}
                                removeVariant={(id) => setVariants(prev => prev.filter(item => item.id !== id))}
                                openPicker={openPicker}
                                stylesConfig={stylesConfig}
                                variantErrors={(errors.variants && errors.variants[v.id]) || {}}
                                units={availableUnits}
                            />
                        ))}
                        <TouchableOpacity onPress={() => setVariants(prev => [...prev, { id: Date.now().toString(), unit: availableUnits[0] || 'Pack', value: '', mrp: '', discount: '', price: '', stock: '' }])} style={[styles.addVariantBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#EEF2FF' }]}>
                            <Ionicons name="add" size={18} color={stylesConfig.primary} />
                            <Text style={[styles.addVariantText, { color: stylesConfig.primary }]}>Add Another Variant</Text>
                        </TouchableOpacity>
                    </SectionCard>

                    {/* ── Features & SEO ── */}
                    <SectionCard title="Features & Specifications" icon="star-outline" {...stylesConfig}>
                        <ChipGroup title="Product Features *" placeholder="E.g. Premium Quality, Water Resistant, etc." data={arrays.features} onAdd={(v) => handleArrayAdd('features', v)} onRemove={(i) => handleArrayRemove('features', i)} errorMsg={errors.features} {...stylesConfig} />

                        <View style={{ height: 10 }} />
                        <ChipGroup title="Product Highlights *" placeholder="E.g. Best Seller, New Arrival" data={arrays.highlights} color="#f59e0b" onAdd={(v) => handleArrayAdd('highlights', v)} onRemove={(i) => handleArrayRemove('highlights', i)} errorMsg={errors.highlights} {...stylesConfig} />

                        <View style={{ height: 10 }} />
                        <SpecificationGroup title="Specifications *" data={arrays.specifications} color="#6366f1" onAdd={(v) => handleArrayAdd('specifications', v)} onRemove={(i) => handleArrayRemove('specifications', i)} errorMsg={errors.specifications} {...stylesConfig} />

                        <View style={{ height: 10 }} />
                        {/* <InputText label="Meta Title (SEO)" placeholder="Meta Title" value={formData.metaTitle} onChangeText={v => handleChange('metaTitle', v)} inputStyle={styles.fixedHeightInput} containerStyle={styles.inputSpacing} /> */}
                        {/* <InputText label="Meta Description (SEO)" placeholder="Meta Description" multiline value={formData.metaDesc} onChangeText={v => handleChange('metaDesc', v)} inputStyle={styles.textArea} containerStyle={styles.inputSpacing} /> */}
                        {/* <ChipGroup title="Meta Keywords" placeholder="E.g. paint, wall paint, etc." data={arrays.metaKeywords} color="#10b981" onAdd={(v) => handleArrayAdd('metaKeywords', v)} onRemove={(i) => handleArrayRemove('metaKeywords', i)} {...stylesConfig} /> */}
                    </SectionCard>

                    {/* Submit */}
                    <Cartbtn
                        text={editingProduct ? 'Update Product' : 'Publish Product'}
                        btnstyle={styles.saveBtn}
                        onPress={handleSave}
                        loadingIndicator={status === 'loading'}
                    />

                    <View style={{ height: 60 }} />
                </ScrollView>


                <SuccessStatusModal
                    visible={showSuccess}
                    title={editingProduct ? "Product Updated Successfully!" : "Product Published Successfully!"}
                    onDone={() => {
                        setShowSuccess(false);
                        dispatch(resetCatalogStatus());
                        navigation.goBack();
                    }}
                    stylesConfig={stylesConfig}
                />

                <DataSelectionModal
                    visible={modalConfig.visible}
                    title={modalConfig.title}
                    data={modalConfig.data}
                    onSelect={handleSelect}
                    onClose={() => setModalConfig(prev => ({ ...prev, visible: false }))}
                    stylesConfig={stylesConfig}
                    selected={
                        modalConfig.type === 'unit' && modalConfig.varId
                            ? (variants.find(v => v.id === modalConfig.varId)?.unit || '')
                            : (modalConfig.type === 'category' || modalConfig.type === 'brand')
                                ? (modalConfig.type === 'category' ? formData.categoryId : formData.brandId)
                                : null
                    }
                />

            </KeyboardAvoidingView>
        </View>
    );
};



// Only AddEditProduct-specific styles not in formStyles
const styles = StyleSheet.create({
    ...StyleSheet.flatten(fs),
    addVariantBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 12, marginTop: 4 },
    addVariantText: { fontSize: 14, fontFamily: FONTS.bold, marginLeft: 8 },
});

export default AddEditProduct;