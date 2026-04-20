import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi, patchApi } from "../../services/api";

const initialState = {
    pendingBookings: [],
    ongoingBookings: [],
    completedBookings: [],
    historyBookings: [],
    status: "idle",
    error: null,
    // Pagination
    pendingPage: 1,
    pendingTotalPages: 1,
    ongoingPage: 1,
    ongoingTotalPages: 1,
    completedPage: 1,
    completedTotalPages: 1,
    historyPage: 1,
    historyTotalPages: 1,
    isFetchingMore: false,
    // Detailed Booking
    currentBooking: null,
    currentBookingStatus: 'idle',
    // Dashboard stats
    vendorBookingStats: null,
    upcomingBookings: [],
};

// 1. Fetch Bookings Thunk
export const fetchBookingsThunk = createAsyncThunk(
    "bookings/fetchBookings",
    async ({ status, page = 1 }, { getState, rejectWithValue }) => {
        try {
            const partnerId = getState().homelyx_auth?.partnerProfile?._id;

            if (!partnerId) {
                return rejectWithValue("Partner ID not found. Please log in again.");
            }

            // Map status to field names for state updates
            const typeMap = {
                'PENDING': 'pending',
                'ACCEPTED': 'ongoing',
                'COMPLETED': 'completed',
                '': 'history' // All bookings
            };
            const type = typeMap[status] || 'history';

            let url = `partner/bookings/${partnerId}?page=${page}&limit=10`;
            if (status) {
                url += `&status=${status}`;
            }

            // console.log(`📡 [fetchBookings] Calling URL (${status || 'ALL'}):`, url);
            const res = await getApi(url);
            // console.log("Response in fetchBookingsThunk:", res?.data);
            if (res?.data?.success) {
                return {
                    data: res?.data?.data,
                    pagination: res?.data?.pagination || { currentPage: page, totalPages: 1 },
                    type
                };
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch bookings");
            }
        } catch (error) {
            // console.log("Error in fetchBookingsThunk:", error);
            const msg = typeof error === 'string' ? error : (error?.message || 'An error occurred');
            return rejectWithValue(msg);
        }
    }
);

// 2. Fetch Single Booking Detail Thunk
export const fetchServiceBookingDetailThunk = createAsyncThunk(
    "bookings/fetchServiceBookingDetail",
    async (bookingId, { getState, rejectWithValue }) => {
        try {
            const partnerId = getState().homelyx_auth?.partnerProfile?._id;
            if (!partnerId) return rejectWithValue("Partner ID not found");

            const url = `partner/booking/${bookingId}/${partnerId}`;
            const res = await getApi(url);

            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch booking details");
            }
        } catch (error) {
            // console.log("Error in fetchServiceBookingDetailThunk:", error);
            const msg = typeof error === 'string' ? error : (error?.message || 'An error occurred');
            return rejectWithValue(msg);
        }
    }
);

// 3. Respond to Service Booking
export const respondToServiceBookingThunk = createAsyncThunk(
    "bookings/respondToServiceBooking",
    async ({ bookingId, action, reason = "" }, { dispatch, rejectWithValue }) => {
        try {
            // console.log(`📡 [respondToBooking] Calling URL with action ${action}: partner/respond/${bookingId}`);

            const payload = {
                action,
                reason: action === 'REJECT' ? reason : ""
            };

            const res = await patchApi(`partner/respond/${bookingId}`, payload);

            if (res?.data?.success) {
                // Refresh data
                dispatch(fetchBookingsThunk({ status: 'PENDING', page: 1 }));
                dispatch(fetchBookingsThunk({ status: 'ACCEPTED', page: 1 }));
                dispatch(fetchBookingsThunk({ status: 'COMPLETED', page: 1 }));
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to update booking status");
            }
        } catch (error) {
            // console.log("Error in respondToServiceBookingThunk:", error);
            const msg = typeof error === 'string' ? error : (error?.message || 'An error occurred');
            return rejectWithValue(msg);
        }
    }
);

// 4. Fetch Vendor Dashboard Booking Stats
export const fetchVendorBookingStatsThunk = createAsyncThunk(
    "bookings/fetchVendorBookingStats",
    async (partnerId, { rejectWithValue }) => {
        try {
            // console.log(`📡 [fetchVendorBookingStats] Calling for partnerId:`, partnerId);
            const res = await getApi(`Home-partner-booking-stats?partnerId=${partnerId}`);
            // console.log(res?.data)
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch booking statistics");
            }
        } catch (error) {
            const msg = typeof error === 'string' ? error : (error?.message || 'An error occurred');
            return rejectWithValue(msg);
        }
    }
);

const bookingSlice = createSlice({
    name: "bookings",
    initialState,
    reducers: {
        resetBookingStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchBookingsThunk.pending, (state, action) => {
                const isFirstPage = !action.meta.arg?.page || action.meta.arg.page === 1;
                if (isFirstPage) {
                    state.status = 'loading';
                } else {
                    state.isFetchingMore = true;
                }
            })
            .addCase(fetchBookingsThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.isFetchingMore = false;

                const { data, pagination, type } = payload;
                const dataField = `${type}Bookings`;
                const pageField = `${type}Page`;
                const totalField = `${type}TotalPages`;

                if (pagination.currentPage === 1) {
                    state[dataField] = data || [];
                } else {
                    state[dataField] = [...state[dataField], ...(data || [])];
                }

                state[pageField] = pagination.currentPage;
                state[totalField] = pagination.totalPages;
            })
            .addCase(fetchBookingsThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.isFetchingMore = false;
                state.error = action.payload;
            })
            // Fetch Single Booking Detail Cases
            .addCase(fetchServiceBookingDetailThunk.pending, (state) => {
                state.currentBookingStatus = 'loading';
                state.currentBooking = null; // Clear previous data
            })
            .addCase(fetchServiceBookingDetailThunk.fulfilled, (state, action) => {
                state.currentBookingStatus = 'succeeded';
                state.currentBooking = action.payload;
            })
            .addCase(fetchServiceBookingDetailThunk.rejected, (state, action) => {
                state.currentBookingStatus = 'failed';
                state.error = action.payload;
            })
            // Fetch Vendor Booking Stats Cases
            .addCase(fetchVendorBookingStatsThunk.pending, (state) => {
                // Background refresh
            })
            .addCase(fetchVendorBookingStatsThunk.fulfilled, (state, { payload }) => {
                state.vendorBookingStats = {
                    pending: payload.pending,
                    accepted: payload.accepted,
                    completed: payload.completed,
                    allOrders: payload.allOrders
                };
                state.upcomingBookings = payload.upcomingBookings || [];
            })
            .addCase(fetchVendorBookingStatsThunk.rejected, (state, action) => {
                state.error = action.payload;
            });
    },
});

export const { resetBookingStatus } = bookingSlice.actions;
export default bookingSlice.reducer;
