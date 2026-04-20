import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getApi, postApi } from '../../services/api';

const initialState = {
    companyData: null,
    notifications: [],
    notificationsLoading: false,
    notificationPagination: null,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
};

// Async thunk to fetch notifications
export const fetchNotificationsThunk = createAsyncThunk(
    'company/fetchNotifications',
    async (page = 1, { rejectWithValue }) => {
        try {
            const response = await getApi(`getPartnerNotifications?page=${page}`);
            if (response?.data?.success) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.message || 'Failed to fetch notifications');
            }
        } catch (error) {
            return rejectWithValue(error?.message || 'Something went wrong');
        }
    }
);

// Async thunk to fetch company data
export const fetchCompanyThunk = createAsyncThunk(
    'company/fetchCompany',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getApi('get/company');
            // Based on the user provided JSON, the structure is response.data.data
            // console.log('Company Data ->', response?.data?.data);
            if (response?.data?.success) {
                return response.data.data;
            } else {
                return rejectWithValue(response?.data?.message || 'Failed to fetch company data');
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// Async thunk to send contact us message
export const contactUsThunk = createAsyncThunk(
    'company/contactUs',
    async (data, { rejectWithValue }) => {
        try {
            console.log('Contact Us Data ->', data);
            const response = await postApi('partner/createContactUs', data);
            if (response?.data?.success) {
                return response.data;
            } else {
                return rejectWithValue(response?.data?.message || 'Failed to send message');
            }
        } catch (error) {
            return rejectWithValue(error?.message || 'Something went wrong');
        }
    }
);

const companySlice = createSlice({
    name: 'homelyx_company',
    initialState,
    reducers: {
        resetCompanyStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCompanyThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchCompanyThunk.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.companyData = action.payload;
            })
            .addCase(fetchCompanyThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Notifications
            .addCase(fetchNotificationsThunk.pending, (state) => {
                state.notificationsLoading = true;
            })
            .addCase(fetchNotificationsThunk.fulfilled, (state, action) => {
                state.notificationsLoading = false;
                state.notifications = action.payload?.data || [];
                state.notificationPagination = action.payload?.pagination || null;
            })
            .addCase(fetchNotificationsThunk.rejected, (state, action) => {
                state.notificationsLoading = false;
                state.error = action.payload;
            });
    },
});

export const { resetCompanyStatus } = companySlice.actions;
export default companySlice.reducer;
