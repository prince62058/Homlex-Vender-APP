import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi, postApi, putApi } from "../../services/api";

const initialState = {
    pendingOrders: [],
    activeOrders: [],
    completedOrders: [],
    allOrders: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    // Pagination data
    pendingPage: 1,
    pendingTotalPages: 1,
    activePage: 1,
    activeTotalPages: 1,
    completedPage: 1,
    completedTotalPages: 1,
    allPage: 1,
    allTotalPages: 1,
    isFetchingMore: false,
    currentOrder: null, // For single order details
    // Dashboard stats
    vendorStats: null,
    lowStockProducts: [],
};

// 1. Fetch Orders Thunk
export const fetchOrdersThunk = createAsyncThunk(
    "orders/fetchOrders",
    async ({ type, page = 1 }, { rejectWithValue }) => {
        try {
            let status = "";
            if (type === "PENDING") status = "PENDING";
            else if (type === "ACTIVE") status = "ACCEPTED"; // User requested Accepted for Active
            else if (type === "COMPLETED") status = "DELIVERED";

            let url = `eCommerce/partner/getOrders?page=${page}&limit=10`;
            if (status) url += `&status=${status}`;

            // console.log(`📡 [fetchOrders] Calling URL (${type}):`, url);
            const res = await getApi(url);
            if (res?.data?.success) {
                return {
                    data: res?.data?.data,
                    pagination: {
                        currentPage: res?.data?.currentPage || page,
                        totalPages: res?.data?.totalPages || 1
                    },
                    type
                };
            } else {
                return rejectWithValue(res?.data?.message || `Failed to fetch ${type} orders`);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 2. Accept Order Thunk
export const acceptOrderThunk = createAsyncThunk(
    "orders/acceptOrder",
    async (orderId, { rejectWithValue, dispatch }) => {
        try {
            const res = await putApi(`eCommerce/partner/updateStatus/${orderId}`, { status: "ACCEPTED" });
            if (res?.data?.success) {
                // Refresh pending and active orders
                // console.log(res?.data)
                dispatch(fetchOrdersThunk({ type: "PENDING", page: 1 }));
                dispatch(fetchOrdersThunk({ type: "ACTIVE", page: 1 }));
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to accept order");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 3. Update Status Thunks (Real Endpoints)
export const verifyWorkingOtpThunk = createAsyncThunk(
    "orders/verifyWorkingOtp",
    async ({ orderId, otp }, { rejectWithValue, dispatch }) => {
        try {
            const res = await postApi(`eCommerce/partner/updateWorking`, { orderId, workingOtp: otp });
            if (res?.data?.success) {
                dispatch(fetchOrdersThunk({ type: "ACTIVE", page: 1 }));
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to verify working OTP");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const verifyCompleteOtpThunk = createAsyncThunk(
    "orders/verifyCompleteOtp",
    async ({ orderId, otp }, { rejectWithValue, dispatch }) => {
        try {
            const res = await postApi(`eCommerce/partner/updateComplete`, { orderId, completedOtp: otp });
            if (res?.data?.success) {
                dispatch(fetchOrdersThunk({ type: "ACTIVE", page: 1 }));
                dispatch(fetchOrdersThunk({ type: "COMPLETED", page: 1 }));
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to verify completion OTP");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const resendOrderOtpThunk = createAsyncThunk(
    "orders/resendOtp",
    async (orderId, { rejectWithValue }) => {
        try {
            const res = await postApi(`eCommerce/partner/resendOtp`, { orderId });
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to resend OTP");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const updateOrderStatusThunk = createAsyncThunk(
    "orders/updateStatus",
    async ({ orderId, status }, { rejectWithValue, dispatch }) => {
        try {
            const res = await putApi(`eCommerce/partner/updateStatus/${orderId}`, { status });
            if (res?.data?.success) {
                dispatch(fetchOrdersThunk({ type: "ACTIVE", page: 1 }));
                dispatch(fetchOrdersThunk({ type: "COMPLETED", page: 1 }));
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to update order status");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const fetchOrderDetailThunk = createAsyncThunk(
    "orders/fetchOrderDetail",
    async (orderId, { rejectWithValue }) => {
        try {
            // console.log(`📡 [fetchOrderDetail] Calling ID:`, orderId);
            const res = await getApi(`eCommerce/partner/getOrderDetail/${orderId}`);
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch order detail");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 4. Fetch Vendor Dashboard Stats
export const fetchVendorStatsThunk = createAsyncThunk(
    "orders/fetchVendorStats",
    async (partnerId, { rejectWithValue }) => {
        try {
            // console.log(`📡 [fetchVendorStats] Calling for partnerId:`, partnerId);
            const res = await getApi(`Home-partner-order-stats?partnerId=${partnerId}`);
            // console.log("res", res?.data)
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch vendor statistics");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

const orderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        resetOrderStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // FETCH ORDERS
            .addCase(fetchOrdersThunk.pending, (state, action) => {
                const isFirstPage = !action.meta.arg?.page || action.meta.arg.page === 1;
                if (isFirstPage) {
                    state.status = 'loading';
                } else {
                    state.isFetchingMore = true;
                }
            })
            .addCase(fetchOrdersThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.isFetchingMore = false;

                const { data, pagination, type } = payload;
                const fieldMap = {
                    PENDING: 'pendingOrders',
                    ACTIVE: 'activeOrders',
                    COMPLETED: 'completedOrders',
                    ALL: 'allOrders'
                };
                const pageMap = {
                    PENDING: 'pendingPage',
                    ACTIVE: 'activePage',
                    COMPLETED: 'completedPage',
                    ALL: 'allPage'
                };
                const totalMap = {
                    PENDING: 'pendingTotalPages',
                    ACTIVE: 'activeTotalPages',
                    COMPLETED: 'completedTotalPages',
                    ALL: 'allTotalPages'
                };

                const dataField = fieldMap[type] || 'allOrders';
                const pageField = pageMap[type] || 'allPage';
                const totalField = totalMap[type] || 'allTotalPages';

                if (pagination.currentPage === 1) {
                    state[dataField] = data || [];
                } else {
                    state[dataField] = [...state[dataField], ...(data || [])];
                }

                state[pageField] = pagination.currentPage;
                state[totalField] = pagination.totalPages;
            })
            .addCase(fetchOrdersThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.isFetchingMore = false;
                state.error = action.payload;
            })

            // ACCEPT ORDER
            .addCase(acceptOrderThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(acceptOrderThunk.fulfilled, (state) => {
                state.status = 'succeeded';
            })
            .addCase(acceptOrderThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // FETCH ORDER DETAIL
            .addCase(fetchOrderDetailThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchOrderDetailThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.currentOrder = payload;
            })
            .addCase(fetchOrderDetailThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // FETCH VENDOR STATS
            .addCase(fetchVendorStatsThunk.pending, (state) => {
                // Background refresh, no status change to avoid full-screen spinners
            })
            .addCase(fetchVendorStatsThunk.fulfilled, (state, { payload }) => {
                state.vendorStats = {
                    pending: payload.pending,
                    accepted: payload.accepted,
                    completed: payload.completed,
                    allOrders: payload.allOrders
                };
                state.lowStockProducts = payload.lowStockProducts || [];
            })
            .addCase(fetchVendorStatsThunk.rejected, (state, action) => {
                state.error = action.payload;
            });
    },
});

export const { resetOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;
