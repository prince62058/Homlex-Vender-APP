import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, useColorScheme, ScrollView, KeyboardAvoidingView, Platform, Image, SafeAreaView } from 'react-native';
import { COLORS, Theme, FONTS } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
// import DocumentPicker from 'react-native-document-picker';
// import { createThumbnail } from 'react-native-create-thumbnail';
import InputText from '../../component/InputText';
import Cartbtn from '../../component/Cartbtn';
import { SectionCard, DropdownField, DataSelectionModal, SuccessStatusModal, MediaGallery } from './components/CatalogFormComponents';
import { formStyles as fs } from './components/formStyles';
import AppHeader from '../../component/AppHeader';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPartnerCategoriesThunk, fetchCitiesThunk, createServiceThunk, updateServiceThunk, fetchServiceDetailThunk, resetCatalogStatus } from '../../redux/homelyx/slices/catalog/catalogSlice';
import { IMAGE_BUCKET_URL } from '../../constants';
import { RNToasty } from 'react-native-toasty';

const CATEGORIES = ['AC Repair', 'Plumbing', 'Cleaning', 'Electrical', 'Painting', 'Home Decor'];
const STATUS_OPTIONS = ['Active', 'Inactive'];
const BOOLEAN_OPTIONS = ['True', 'False'];
const CITY_OPTIONS = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur'];

const AddEditService = ({ navigation, route }) => {
    const isDark = useColorScheme() === 'dark';
    const stylesConfig = useMemo(() => ({
        isDark,
        primary: COLORS.primary,
        cardBg: isDark ? '#1a1a1a' : '#fff',
        border: isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
        textMain: isDark ? '#f3f4f6' : '#111827',
        muted: isDark ? '#9ca3af' : '#6b7280',
        themeMode: isDark ? Theme.dark : Theme.light
    }), [isDark]);

    const editingService = route.params?.service;

    // Form States
    const [formData, setFormData] = useState({
        parentCategory: editingService?.parentCategory || '',
        name: editingService?.name || '',
        price: editingService?.price?.toString() || '',
        experience: editingService?.experience?.toString() || '',
        desc: editingService?.description || editingService?.desc || '',
        status: editingService?.status || 'Active',
        // disable: editingService?.disable || 'False',
        cityId: editingService?.cityId || '',
        cityName: editingService?.cityName || '',
        categoryId: editingService?.categoryId || editingService?.pCategory || '',
    });

    const [assets, setAssets] = useState({
        icon: typeof editingService?.icon === 'string' ? (editingService.icon.startsWith('http') ? editingService.icon : `${IMAGE_BUCKET_URL}${editingService.icon}`) : null,
        banner: typeof editingService?.banner === 'string' ? (editingService.banner.startsWith('http') ? editingService.banner : `${IMAGE_BUCKET_URL}${editingService.banner}`) : null,
        optionalImages: Array.isArray(editingService?.optionalImages) ? editingService.optionalImages : [],
        optionalVideos: Array.isArray(editingService?.optionalVideos) ? editingService.optionalVideos : [],
    });

    const [modalConfig, setModalConfig] = useState({ visible: false, title: '', data: [], target: '' });
    const [showSuccess, setShowSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    const dispatch = useDispatch();
    const { partnerCategories: categories, cities, status, error, selectedServiceDetail } = useSelector(state => state.homelyx_catalog);

    // Memoize name lists to avoid re-creating arrays used by pickers
    const parentCategoryNames = useMemo(() => Array.isArray(categories) ? categories.map(c => c.name) : [], [categories]);
    const cityNames = useMemo(() => Array.isArray(cities) ? cities.map(c => c.cityName) : [], [cities]);
    const partnerId = useSelector(state => state.homelyx_auth?.partnerProfile?._id || state.homelyx_auth?.partnerProfile?.id);

    useEffect(() => {
        dispatch(fetchPartnerCategoriesThunk());
        dispatch(fetchCitiesThunk());
        // 🔄 Fetch fresh detail if editing
        if (editingService?._id) {
            dispatch(fetchServiceDetailThunk(editingService._id));
        }
    }, [dispatch, editingService?._id]);

    // 🔄 Sync detailed data to form state
    useEffect(() => {
        if (selectedServiceDetail && editingService?._id === selectedServiceDetail._id) {
            const detail = selectedServiceDetail;
            
            setFormData(prev => ({
                ...prev,
                name: detail.name || prev.name,
                parentCategory: detail.pCategory?.name || prev.parentCategory,
                categoryId: detail.pCategory?._id || prev.categoryId,
                price: detail.price?.toString() || prev.price,
                experience: detail.workExperience?.toString() || prev.experience,
                desc: detail.description || prev.desc,
                status: detail.categoryStatus === 'approved' ? 'Active' : 'Inactive',
                cityId: Array.isArray(detail.cityId) ? detail.cityId.map(c => c._id) : prev.cityId,
                cityName: Array.isArray(detail.cityId) ? detail.cityId.map(c => c.cityName) : prev.cityName,
            }));

            // Resolve Banner URL from array
            const bannerUrl = Array.isArray(detail.banner) && detail.banner.length > 0 ? detail.banner[0].url : null;

            setAssets(prev => ({
                ...prev,
                icon: typeof detail.icon === 'string' ? (detail.icon.startsWith('http') ? detail.icon : `${IMAGE_BUCKET_URL}${detail.icon}`) : prev.icon,
                banner: typeof bannerUrl === 'string' ? (bannerUrl.startsWith('http') ? bannerUrl : `${IMAGE_BUCKET_URL}${bannerUrl}`) : prev.banner,
                optionalImages: Array.isArray(detail.images) ? detail.images.map(img => img.startsWith('http') ? img : `${IMAGE_BUCKET_URL}${img}`) : prev.optionalImages,
                optionalVideos: Array.isArray(detail.videos) ? detail.videos : prev.optionalVideos,
            }));
        }
    }, [selectedServiceDetail, editingService?._id]);

    useEffect(() => {
        if (status === 'failed' && error) {
            RNToasty.Error({ title: error });
            dispatch(resetCatalogStatus());
        }
    }, [status, error, dispatch]);

    const handleChange = useCallback((field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setErrors(prev => (prev && prev[field] ? ({ ...prev, [field]: null }) : prev));
    }, []);

    const openPicker = useCallback((target, title, data) => {
        setModalConfig({ visible: true, title, data, target });
    }, []);

    const handleSelect = useCallback((val) => {
        const { target } = modalConfig;
        if (target === 'parentCategory') {
            const selected = categories.find(c => c.name === val);
            setFormData(prev => ({ ...prev, parentCategory: val, categoryId: selected?._id || selected?.id || '' }));
        } else if (target === 'cityId') {
            const selected = cities.find(c => c.cityName === val);
            setFormData(prev => {
                const currentCities = Array.isArray(prev.cityId) ? prev.cityId : (prev.cityId ? [prev.cityId] : []);
                const currentCityNames = Array.isArray(prev.cityName) ? prev.cityName : (prev.cityName ? [prev.cityName] : []);

                if (currentCities.includes(selected?._id)) {
                    return {
                        ...prev,
                        cityId: currentCities.filter(id => id !== selected?._id),
                        cityName: currentCityNames.filter(name => name !== val)
                    };
                } else {
                    return {
                        ...prev,
                        cityId: [...currentCities, selected?._id],
                        cityName: [...currentCityNames, val]
                    };
                }
            });
        } else {
            setFormData(prev => ({ ...prev, [target]: val }));
        }

        if (target !== 'cityId') {
            setModalConfig(prev => ({ ...prev, visible: false }));
        }
    }, [modalConfig, categories, cities]);

    const pickImage = async (target, multiple = false) => {
        try {
            const options = {
                cropping: !multiple,
                freeStyleCropEnabled: true,
                mediaType: 'photo',
            };
            if (multiple) {
                const images = await ImagePicker.openPicker({ ...options, multiple: true, maxFiles: 10 });
                setAssets(prev => ({ ...prev, [target]: [...prev[target], ...images.map(i => i.path)].slice(0, 10) }));
            } else {
                const image = await ImagePicker.openPicker(options);
                setAssets(prev => ({ ...prev, [target]: image.path }));
            }
        } catch (e) { /* ignore user cancel/errors quietly */ }
    };

    /* Video picker disabled for now
    const pickVideo = async () => {
        try {
            const result = await DocumentPicker.pickSingle({
                type: [DocumentPicker.types.video],
            });
            if (result && result.uri) {
                // Generate Thumbnail
                const thumbnail = await createThumbnail({ url: result.uri, timeStamp: 1000 });

                setAssets(prev => ({
                    ...prev,
                    optionalVideos: [...prev.optionalVideos, { uri: result.uri, thumbnail: thumbnail.path }].slice(0, 5)
                }));
            }
        } catch (e) {
            if (!DocumentPicker.isCancel(e)) {
                // console.log('Video picker error:', e);
            }
        }
    };
    */

    const removeMedia = (target, index) => {
        setAssets(prev => ({ ...prev, [target]: prev[target].filter((_, i) => i !== index) }));
    };

    const handleSave = async () => {
        // Simple Validation
        let newErrors = {};
        if (!formData.name || !formData.name.trim()) newErrors.name = 'Service name required';
        if (!formData.parentCategory) newErrors.parentCategory = 'Parent category required';
        if (!formData.price) newErrors.price = 'Price required';
        if (!formData.experience) newErrors.experience = 'Experience required';
        if (!formData.desc || !formData.desc.trim()) newErrors.desc = 'Description required';
        if (!formData.categoryId) newErrors.categoryId = 'Category required';
        if (!formData.status) newErrors.status = 'Status required';
        if (!formData.cityId || (Array.isArray(formData.cityId) && formData.cityId.length === 0)) newErrors.cityId = 'Select at least one city';
        if (!assets.icon) newErrors.icon = 'Icon image required';
        if (!assets.banner) newErrors.banner = 'Banner image required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const body = new FormData();
        body.append('name', formData.name);
        body.append('price', formData.price);
        body.append('description', formData.desc);
        body.append('workExperience', formData.experience);
        body.append('pCategory', formData.categoryId);
        body.append('status', formData.status === 'Active' ? 'APPROVED' : 'PENDING');
        body.append('partnerId', partnerId);

        // Multi-city IDs
        if (Array.isArray(formData.cityId)) {
            formData.cityId.forEach((id, index) => {
                body.append(`cityId[${index}]`, id);
            });
        } else if (formData.cityId) {
            body.append('cityId[0]', formData.cityId);
        }

        // Assets (Handling URL vs File Upload)
        const appendAsset = (key, uri, fallbackName, isArrayField = false) => {
            if (!uri) return;
            
            const isUrl = typeof uri === 'string' && uri.startsWith('http');
            
            if (isUrl) {
                if (isArrayField) {
                    // For gallery arrays, we send the relative path to maintain the item in the server list
                    body.append(key, uri.replace(IMAGE_BUCKET_URL, ''));
                } else {
                    // For single fields like Icon/Banner, we SKIP appending if it's an existing URL.
                    // This tells the server "don't change this field".
                    // console.log(`ℹ️ [handleSave] Skipping existing asset for ${key} to prevent format error.`);
                }
            } else {
                // New asset: upload file
                const fileUri = typeof uri === 'object' ? uri.uri : uri;
                if (!fileUri) return;

                body.append(key, {
                    uri: fileUri,
                    name: fallbackName,
                    type: fileUri.includes('.mp4') ? 'video/mp4' : 'image/jpeg'
                });
            }
        };

        appendAsset('icon', assets.icon, 'icon.jpg', false);
        appendAsset('banner', assets.banner, 'banner.jpg', false);

        assets.optionalImages.forEach((uri, index) => {
            appendAsset('images', uri, `image_${index}.jpg`, true);
        });

        // Video upload disabled for now
        /*
        assets.optionalVideos.forEach((vid, index) => {
            const uri = typeof vid === 'string' ? vid : vid?.uri;
            appendAsset('videos', uri, `video_${index}.mp4`, true);
        });
        */

        const isUpdate = !!editingService?._id;
        const resultAction = isUpdate
            ? await dispatch(updateServiceThunk({ 
                categoryId: editingService._id, 
                partnerProfileId: partnerId, 
                formData: body 
              }))
            : await dispatch(createServiceThunk(body));

        if (isFulfilled(resultAction)) {
            setShowSuccess(true);
        }
    };

    const isFulfilled = (action) => action.type.endsWith('/fulfilled');

    return (
        <View style={[styles.root, { backgroundColor: isDark ? '#000' : '#F3F4F6' }]}>
            <AppHeader title={editingService ? 'Edit Service' : 'Add New Service'} />
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.root}>

                <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                    {/* Section 1: Main Assets */}
                    <SectionCard title="Service Visuals" icon="image-outline" {...stylesConfig}>
                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <Text style={[styles.labeltext, { color: stylesConfig.muted }]}>Icon Image *</Text>
                                <TouchableOpacity style={[styles.assetPicker, { borderColor: stylesConfig.border }]} onPress={() => pickImage('icon')}>
                                    {assets.icon ? <Image source={{ uri: assets.icon }} style={styles.fullImg} /> : <View style={styles.pickerInner}><Ionicons name="cloud-upload-outline" size={24} color={stylesConfig.primary} /><Text style={[styles.pickerBtnText, { color: stylesConfig.primary }]}>Choose File</Text></View>}
                                </TouchableOpacity>
                                {errors.icon && (
                                    <Text style={{ color: '#ef4444', marginLeft: 6, marginTop: 6 }}>{errors.icon}</Text>
                                )}
                            </View>
                            <View style={styles.gridColRight}>
                                <Text style={[styles.labeltext, { color: stylesConfig.muted }]}>Banner Image *</Text>
                                <TouchableOpacity style={[styles.assetPicker, { borderColor: stylesConfig.border }]} onPress={() => pickImage('banner')}>
                                    {assets.banner ? <Image source={{ uri: assets.banner }} style={styles.fullImg} /> : <View style={styles.pickerInner}><Ionicons name="cloud-upload-outline" size={24} color={stylesConfig.primary} /><Text style={[styles.pickerBtnText, { color: stylesConfig.primary }]}>Choose File</Text></View>}
                                </TouchableOpacity>
                                {errors.banner && (
                                    <Text style={{ color: '#ef4444', marginLeft: 6, marginTop: 6 }}>{errors.banner}</Text>
                                )}
                            </View>
                        </View>

                    </SectionCard>

                    {/* Section 2: Core Details */}
                    <SectionCard title="Service Information" icon="construct-outline" {...stylesConfig}>
                        <DropdownField label="Parent Category *" value={formData.parentCategory} onPress={() => openPicker('parentCategory', 'Select Category', parentCategoryNames)} errorMsg={errors.parentCategory} containerStyle={styles.inputSpacing} {...stylesConfig} />

                        <InputText label="Sub Service Name *" placeholder="Enter service name" value={formData.name} onChangeText={v => handleChange('name', v)} errorMsg={errors.name} inputStyle={styles.fixedHeightInput} containerStyle={styles.inputSpacing} />

                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <InputText label="Price *" placeholder="Enter price" keyboardType="numeric" value={formData.price} onChangeText={v => handleChange('price', v)} errorMsg={errors.price} inputStyle={styles.fixedHeightInput} />
                            </View>
                            <View style={styles.gridColRight}>
                                <InputText label="Work Experience (Years) *" placeholder="Enter years" keyboardType="numeric" value={formData.experience} onChangeText={v => handleChange('experience', v)} inputStyle={styles.fixedHeightInput} errorMsg={errors.experience} />
                            </View>
                        </View>

                        <InputText label="Description *" placeholder="Write service description..." multiline value={formData.desc} onChangeText={v => handleChange('desc', v)} errorMsg={errors.desc} inputStyle={styles.textArea} containerStyle={styles.inputSpacing} />
                    </SectionCard>

                    {/* Section 3: Availability & Status */}
                    <SectionCard title="Status & City" icon="location-outline" {...stylesConfig}>
                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <DropdownField label="Status *" value={formData.status} onPress={() => openPicker('status', 'Select Status', STATUS_OPTIONS)} {...stylesConfig} />
                            </View>
                            {/* <View style={styles.gridColRight}>
                                <DropdownField label="Disable *" value={formData.disable} onPress={() => openPicker('disable', 'Disable Service?', BOOLEAN_OPTIONS)} {...stylesConfig} />
                            </View> */}
                        </View>
                        <DropdownField label="City Id *" value={Array.isArray(formData.cityName) ? formData.cityName.join(', ') : formData.cityName} onPress={() => openPicker('cityId', 'Select Cities', cityNames)} errorMsg={errors.cityId} {...stylesConfig} />
                    </SectionCard>

                    {/* Section 4: Optional Gallery */}
                    <SectionCard title="Optional Media" icon="library-outline" {...stylesConfig}>
                        <View style={styles.gridRow}>
                            <View style={styles.gridColLeft}>
                                <Text style={[styles.labeltext, { color: stylesConfig.muted }]}>Images (Max 10)</Text>
                                <TouchableOpacity style={[styles.assetPicker, { borderColor: stylesConfig.border }]} onPress={() => pickImage('optionalImages', true)}>
                                    <View style={styles.pickerInner}><Ionicons name="images-outline" size={24} color={stylesConfig.muted} /><Text style={[styles.pickerBtnText, { color: stylesConfig.muted }]}>Choose Files</Text></View>
                                </TouchableOpacity>
                                <MediaGallery data={assets.optionalImages} onRemove={(idx) => removeMedia('optionalImages', idx)} isDark={isDark} />
                            </View>
                            {/* Video picker UI disabled for now
                            <View style={styles.gridColRight}>
                                <Text style={[styles.labeltext, { color: stylesConfig.muted }]}>Videos (Optional)</Text>
                                <TouchableOpacity style={[styles.assetPicker, { borderColor: stylesConfig.border }]} onPress={pickVideo}>
                                    <View style={styles.pickerInner}><Ionicons name="videocam-outline" size={24} color={stylesConfig.muted} /><Text style={[styles.pickerBtnText, { color: stylesConfig.muted }]}>Choose Videos</Text></View>
                                </TouchableOpacity>
                                <MediaGallery data={assets.optionalVideos} onRemove={(idx) => removeMedia('optionalVideos', idx)} type="video" isDark={isDark} />
                            </View>
                            */}
                        </View>
                    </SectionCard>

                    <Cartbtn
                        text={editingService ? 'UPDATE SUB SERVICE' : 'CREATE SUB SERVICE'}
                        btnstyle={styles.saveBtn}
                        onPress={handleSave}
                        loadingIndicator={status === 'loading'}
                    />

                </ScrollView>

                <DataSelectionModal
                    visible={modalConfig.visible}
                    title={modalConfig.title}
                    data={modalConfig.data}
                    onSelect={handleSelect}
                    onClose={() => setModalConfig(prev => ({ ...prev, visible: false }))}
                    stylesConfig={stylesConfig}
                    selected={modalConfig.target === 'cityId' ? (Array.isArray(formData.cityName) ? formData.cityName : (formData.cityName ? [formData.cityName] : [])) : formData[modalConfig.target]}
                />
                <SuccessStatusModal visible={showSuccess} title="Service Saved Successfully!" onDone={() => { setShowSuccess(false); navigation.goBack(); }} stylesConfig={stylesConfig} />

            </KeyboardAvoidingView>
        </View>
    );
};

// Only AddEditService-specific styles not in formStyles
const styles = StyleSheet.create({
    ...StyleSheet.flatten(fs),
    textArea: { height: 100, textAlignVertical: 'top' },
    saveBtn: { justifyContent: 'center', alignItems: 'center', marginTop: 12, elevation: 2 },
    saveBtnText: { color: '#fff', fontSize: 15, fontFamily: FONTS.black, letterSpacing: 0.5 },
});

export default AddEditService;
