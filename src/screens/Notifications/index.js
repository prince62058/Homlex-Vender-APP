import React, { useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector, useDispatch } from 'react-redux';
import AppHeader from '../../component/AppHeader';
import { useTheme } from '../../utils/useTheme';
import { COLORS } from '../../constants';
import { fetchNotificationsThunk } from '../../redux/homelyx/slices/company/companySlice';
import styles from './styles';

const Notifications = () => {
    const dispatch = useDispatch();
    const { isDark, themeMode } = useTheme();
    
    const { notifications = [], notificationsLoading = false } = useSelector(state => state.homelyx_company || {});

    const loadNotifications = useCallback(() => {
        dispatch(fetchNotificationsThunk(1));
    }, [dispatch]);

    useEffect(() => {
        loadNotifications();
    }, [loadNotifications]);

    const getIcon = (type) => {
        switch (type) {
            case 'SERVICE_NEW_BOOKING':
                return { name: 'calendar', color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.1)' };
            case 'SERVICE_PARTNER_ACTION':
                return { name: 'construct', color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)' };
            case 'inventory':
                return { name: 'cube', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)' };
            case 'promotion':
                return { name: 'megaphone', color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.1)' };
            default:
                return { name: 'notifications', color: '#64748B', bg: 'rgba(100, 116, 139, 0.1)' };
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const renderItem = ({ item }) => {
        const iconConfig = getIcon(item.type);

        return (
            <TouchableOpacity 
                activeOpacity={0.7}
                style={[
                    styles.notificationItem, 
                    { 
                        backgroundColor: isDark ? '#1e293b' : '#FFFFFF',
                        borderLeftWidth: item.seen ? 0 : 4,
                        borderLeftColor: COLORS.primary
                    }
                ]}
            >
                <View style={[styles.iconContainer, { backgroundColor: iconConfig.bg }]}>
                    <Ionicons name={iconConfig.name} size={24} color={iconConfig.color} />
                </View>
                <View style={styles.textContainer}>
                    <View style={styles.headerRow}>
                        <Text style={[styles.title, { color: themeMode.textPrimary }]} numberOfLines={1}>
                            {item.title}
                        </Text>
                        <Text style={[styles.timestamp, { color: themeMode.textSecondary }]}>
                            {formatDate(item.updatedAt || item.date || item.createdAt)}
                        </Text>
                    </View>
                    <Text style={[styles.body, { color: themeMode.textSecondary }]} numberOfLines={2}>
                        {item.message || item.body}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    const EmptyState = () => (
        <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={80} color={isDark ? '#334155' : '#E2E8F0'} />
            <Text style={[styles.emptyTitle, { color: themeMode.textPrimary }]}>No Notifications Yet</Text>
            <Text style={[styles.emptySubtitle, { color: themeMode.textSecondary }]}>
                We'll notify you when something important happens!
            </Text>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeMode.background }]}>
            <AppHeader title="Notifications" />
            
            <FlatList
                data={notifications}
                renderItem={renderItem}
                keyExtractor={item => item._id || item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={notificationsLoading ? null : EmptyState}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={notificationsLoading}
                        onRefresh={loadNotifications}
                        colors={[COLORS.primary]}
                        tintColor={COLORS.primary}
                    />
                }
            />
            {notificationsLoading && (notifications?.length ?? 0) === 0 && (
                <View style={{ position: 'absolute', top: 200, left: 0, right: 0 }}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            )}
        </View>
    );
};

export default Notifications;
