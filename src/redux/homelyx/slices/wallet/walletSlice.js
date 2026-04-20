import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi, postApi } from "../../services/api";

const initialState = {
    walletData: null,
    transactions: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    // Pagination for transactions
    page: 1,
    totalPages: 1,
    isFetchingMore: false,
    
    // Dedicated Withdrawal History
    withdrawalRequests: [],
    withdrawPage: 1,
    withdrawTotalPages: 1,
};

// 1. Fetch Wallet Balance
export const fetchWalletThunk = createAsyncThunk(
    "wallet/fetchWallet",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getApi("my-wallet");
            // console.log("Wallet Response", res?.data);
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch wallet");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 2. Fetch Transactions
export const fetchTransactionsThunk = createAsyncThunk(
    "wallet/fetchTransactions",
    async ({ type, page = 1 }, { rejectWithValue }) => {
        try {
            const res = await getApi(`partner-transactions?type=${type}&page=${page}`);
            if (res?.data?.success) {
                return {
                    data: res?.data?.data,
                    pagination: res?.data?.pagination,
                    type
                };
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch transactions");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 3. Request Withdrawal
export const requestWithdrawalThunk = createAsyncThunk(
    "wallet/requestWithdrawal",
    async (data, { rejectWithValue }) => {
        try {
            // Payload: { amount, BankId }
            const res = await postApi("request-withdrawal", data);
            // console.log("Withdrawal Request Response:", res?.data);
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to submit withdrawal request");
            }
        } catch (error) {
            return rejectWithValue(error || "Withdrawal failed");
        }
    }
);

// 4. Fetch Withdrawal Requests (History)
export const fetchWithdrawalRequestsThunk = createAsyncThunk(
    "wallet/fetchWithdrawalRequests",
    async ({ status, page = 1 }, { rejectWithValue }) => {
        try {
            // endpoint: withdrawal-requests?status=PENDING&page=1
            // if status is null/empty, it returns all
            let url = `withdrawal-requests?page=${page}`;
            if (status && status !== 'ALL') {
                url += `&status=${status}`;
            }
            
            const res = await getApi(url);
            // console.log("Withdrawal History Response:", res?.data);
            if (res?.data?.success) {
                return {
                    data: res?.data?.data,
                    pagination: res?.data?.pagination,
                    status: status || 'ALL'
                };
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch withdrawal history");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

const walletSlice = createSlice({
    name: "wallet",
    initialState,
    reducers: {
        resetWalletStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // WALLET DATA
            .addCase(fetchWalletThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchWalletThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.walletData = payload;
            })
            .addCase(fetchWalletThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // TRANSACTIONS
            .addCase(fetchTransactionsThunk.pending, (state, action) => {
                const isFirstPage = !action.meta.arg?.page || action.meta.arg.page === 1;
                if (isFirstPage) {
                    state.status = 'loading';
                } else {
                    state.isFetchingMore = true;
                }
            })
            .addCase(fetchTransactionsThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.isFetchingMore = false;

                if (payload.pagination?.page === 1) {
                    state.transactions = payload.data || [];
                } else {
                    state.transactions = [...state.transactions, ...(payload.data || [])];
                }

                state.page = payload.pagination?.page || 1;
                state.totalPages = payload.pagination?.pages || 1;
            })
            .addCase(fetchTransactionsThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.isFetchingMore = false;
                state.error = action.payload;
            })

            // REQUEST WITHDRAWAL
            .addCase(requestWithdrawalThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(requestWithdrawalThunk.fulfilled, (state) => {
                state.status = 'succeeded';
            })
            .addCase(requestWithdrawalThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // WITHDRAWAL REQUESTS HISTORY
            .addCase(fetchWithdrawalRequestsThunk.pending, (state, action) => {
                const isFirstPage = !action.meta.arg?.page || action.meta.arg.page === 1;
                if (isFirstPage) {
                    state.status = 'loading';
                } else {
                    state.isFetchingMore = true;
                }
            })
            .addCase(fetchWithdrawalRequestsThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.isFetchingMore = false;

                if (payload.pagination?.page === 1) {
                    state.withdrawalRequests = payload.data || [];
                } else {
                    state.withdrawalRequests = [...state.withdrawalRequests, ...(payload.data || [])];
                }

                state.withdrawPage = payload.pagination?.page || 1;
                state.withdrawTotalPages = payload.pagination?.pages || 1;
            })
            .addCase(fetchWithdrawalRequestsThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.isFetchingMore = false;
                state.error = action.payload;
            });
    },
});

export const { resetWalletStatus } = walletSlice.actions;
export default walletSlice.reducer;
