import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi, postApi, deleteApi } from "../../services/api";

const initialState = {
    banks: [],          // BANK type accounts
    upis: [],           // UPI type accounts
    status: "idle",
    addStatus: "idle",
    deleteStatus: "idle",
    error: null,
};

// ─── 1. Fetch all banks or UPIs ─────────────────────────────────────────────
export const fetchBanksThunk = createAsyncThunk(
    "bank/fetchBanks",
    async (paymentType = "BANK", { rejectWithValue }) => {
        try {
            const res = await getApi(`my-banks?paymentType=${paymentType}`);
            if (res?.data?.success) {
                return { data: res.data.data, paymentType };
            }
            return rejectWithValue(res?.data?.message || "Failed to fetch");
        } catch (error) {
            return rejectWithValue(typeof error === 'string' ? error : error.message || "Failed to fetch");
        }
    }
);

// ─── 2. Add Bank or UPI ─────────────────────────────────────────────────────
export const addBankThunk = createAsyncThunk(
    "bank/addBank",
    async (payload, { rejectWithValue }) => {
        try {
            const res = await postApi("add-bank", payload);
            if (res?.data?.success) {
                return { data: res.data.data, paymentType: payload.paymentType };
            }
            return rejectWithValue(res?.data?.message || "Failed to add");
        } catch (error) {
            return rejectWithValue(typeof error === 'string' ? error : error.message || "Failed to add");
        }
    }
);

// ─── 3. Delete Bank or UPI ──────────────────────────────────────────────────
export const deleteBankThunk = createAsyncThunk(
    "bank/deleteBank",
    async ({ bankId, paymentType }, { rejectWithValue }) => {
        try {
            const res = await deleteApi(`delete-bank/${bankId}`);
            if (res?.data?.success) {
                return { bankId, paymentType };
            }
            return rejectWithValue(res?.data?.message || "Failed to delete");
        } catch (error) {
            return rejectWithValue(typeof error === 'string' ? error : error.message || "Failed to delete");
        }
    }
);

// ─── Slice ───────────────────────────────────────────────────────────────────
const bankSlice = createSlice({
    name: "bank",
    initialState,
    reducers: {
        clearBankError: (state) => { state.error = null; },
    },
    extraReducers: (builder) => {
        builder
            // FETCH
            .addCase(fetchBanksThunk.pending, (state) => { state.status = "loading"; })
            .addCase(fetchBanksThunk.fulfilled, (state, { payload }) => {
                state.status = "succeeded";
                if (payload.paymentType === "UPI") {
                    state.upis = payload.data || [];
                } else {
                    state.banks = payload.data || [];
                }
            })
            .addCase(fetchBanksThunk.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })

            // ADD
            .addCase(addBankThunk.pending, (state) => { state.addStatus = "loading"; })
            .addCase(addBankThunk.fulfilled, (state, { payload }) => {
                state.addStatus = "succeeded";
                // Will refetch from server, no optimistic update needed
            })
            .addCase(addBankThunk.rejected, (state, action) => {
                state.addStatus = "failed";
                state.error = action.payload;
            })

            // DELETE
            .addCase(deleteBankThunk.pending, (state) => { state.deleteStatus = "loading"; })
            .addCase(deleteBankThunk.fulfilled, (state, { payload }) => {
                state.deleteStatus = "succeeded";
                if (payload.paymentType === "UPI") {
                    state.upis = state.upis.filter(u => u._id !== payload.bankId);
                } else {
                    state.banks = state.banks.filter(b => b._id !== payload.bankId);
                }
            })
            .addCase(deleteBankThunk.rejected, (state, action) => {
                state.deleteStatus = "failed";
                state.error = action.payload;
            });
    },
});

export const { clearBankError } = bankSlice.actions;
export default bankSlice.reducer;
