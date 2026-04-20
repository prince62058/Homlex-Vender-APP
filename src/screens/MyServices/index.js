import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StatusBar, useColorScheme, FlatList } from 'react-native';
import { Theme } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { catalogStyles as s } from '../MyCatalog/components/catalogStyles';
import { CatalogHeader, CatalogFooterBtn, DeleteModal, ServiceCard, ServiceStatusFilter, FLATLIST_PERF_PROPS } from '../MyCatalog/components/catalogComponents';
import AppHeader from '../../component/AppHeader';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPartnerServicesThunk } from '../../redux/homelyx/slices/catalog/catalogSlice';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { COLORS } from '../../constants';
import { useTheme } from '../../utils/useTheme';

const MyServices = ({ navigation }) => {
    const { isDark, themeMode } = useTheme();
    const dispatch = useDispatch();

    const [activeStatus, setActiveStatus] = useState('All');
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const { partnerProfile } = useSelector(state => state.homelyx_auth);
    const {
        partnerServices,
        status,
        servicePage,
        serviceTotalPages,
        isFetchingMoreServices
    } = useSelector(state => state.homelyx_catalog);

    const fetchServices = useCallback((page = 1, shouldRefresh = false) => {
        if (!partnerProfile?._id) return;

        dispatch(fetchPartnerServicesThunk({
            partnerProfileId: partnerProfile._id,
            status: activeStatus === 'All' ? undefined : activeStatus.toLowerCase(),
            page
        }));
    }, [dispatch, partnerProfile?._id, activeStatus]);

    useEffect(() => {
        fetchServices(1);
    }, [fetchServices]);

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        fetchServices(1, true);
        setTimeout(() => setIsRefreshing(false), 1000);
    }, [fetchServices]);

    const handleLoadMore = useCallback(() => {
        if (!isFetchingMoreServices && servicePage < serviceTotalPages) {
            fetchServices(servicePage + 1);
        }
    }, [isFetchingMoreServices, servicePage, serviceTotalPages, fetchServices]);

    const handleDelete = useCallback(() => {
        // Logic for deletion (API call needed if real)
        setShowDeleteModal(false);
        setItemToDelete(null);
    }, []);

    const confirmDelete = useCallback((item) => {
        setItemToDelete(item);
        setShowDeleteModal(true);
    }, []);

    const renderService = useCallback(({ item }) => (
        <ServiceCard
            item={item}
            isDark={isDark}
            themeMode={themeMode}
            onEdit={() => navigation.navigate('AddEditService', { service: item })}
            onDelete={() => confirmDelete(item)}
        />
    ), [isDark, themeMode, navigation, confirmDelete]);

    const renderFooter = useCallback(() => {
        if (!isFetchingMoreServices) return null;
        return (
            <View style={{ paddingVertical: 20 }}>
                <ActivityIndicator color={COLORS.primary} />
            </View>
        );
    }, [isFetchingMoreServices]);

    return (
        <View style={[s.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="My Services" />

            <View style={[s.content, { backgroundColor: themeMode.background }]}>
                <View style={{ backgroundColor: themeMode.background, paddingTop: 10 }}>
                    <ServiceStatusFilter
                        activeStatus={activeStatus}
                        onStatusChange={setActiveStatus}
                        themeMode={themeMode}
                    />
                </View>

                {status === 'loading' && partnerServices.length === 0 ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <ActivityIndicator size="large" color={COLORS.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={partnerServices}
                        numColumns={2}
                        columnWrapperStyle={s.gridRow}
                        keyExtractor={item => item._id}
                        renderItem={renderService}
                        contentContainerStyle={[
                            s.listContent,
                            { backgroundColor: themeMode.background },
                            partnerServices.length === 0 && { flexGrow: 1, justifyContent: 'center' }
                        ]}
                        showsVerticalScrollIndicator={false}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter}
                        refreshControl={
                            <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} colors={[COLORS.primary]} />
                        }
                        {...FLATLIST_PERF_PROPS}
                        ListEmptyComponent={
                            <View style={[s.emptyHub, { marginTop: -60 }]}>
                                <Ionicons name="construct-outline" size={60} color={themeMode.textMuted} />
                                <Text style={[s.emptyText, { color: themeMode.textMuted }]}>No services found</Text>
                            </View>
                        }
                    />
                )}
            </View>

            <CatalogFooterBtn
                label="Add New Service"
                onPress={() => navigation.navigate('AddEditService')}
                themeMode={themeMode}
            />

            <DeleteModal
                visible={showDeleteModal}
                itemName={itemToDelete?.name}
                title="Remove Service?"
                onConfirm={handleDelete}
                onCancel={() => setShowDeleteModal(false)}
                themeMode={themeMode}
            />
        </View>
    );
};

export default MyServices;
