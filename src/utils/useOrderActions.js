import { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';

export const useOrderActions = (fetchApi, apiParams = []) => {
    const dispatch = useDispatch();
    const [loadingIndicator, setLoadingIndicator] = useState(false);
    const [orderId, setOrderId] = useState(null);
    const [page, setPage] = useState(1);
    const [downloading, setDownloading] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [accepted, setAccepted] = useState([]);
    const [workingOrders, setWorkingOrders] = useState([]);

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        dispatch(fetchApi(...apiParams, '', (isLoading) => {
            setIsRefreshing(isLoading);
        }));
    }, [dispatch, fetchApi, ...apiParams]);

    const handleLoadMore = useCallback((totalPages) => {
        if (totalPages > page) {
            dispatch(fetchApi(...apiParams, '', (isLoading, success) => {
                setDownloading(isLoading);
                if (success === 'success') setPage(prev => prev + 1);
            }, page));
        }
    }, [dispatch, fetchApi, page, ...apiParams]);

    const handleActionSuccess = useCallback((id, type) => {
        if (type === 'working') {
            setWorkingOrders(prev => [...prev, id]);
        }
        dispatch(fetchApi(...apiParams));
    }, [dispatch, fetchApi, ...apiParams]);

    return {
        loadingIndicator, setLoadingIndicator,
        orderId, setOrderId,
        page, setPage,
        downloading, setDownloading,
        isRefreshing, setIsRefreshing,
        accepted, setAccepted,
        workingOrders, setWorkingOrders,
        handleRefresh,
        handleLoadMore,
        handleActionSuccess
    };
};
