import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi } from "../../services/api";

const initialState = {
    averageRating: 0,
    count: 0,
    status: 'idle',
    error: null,
};

// Thunk to fetch partner average rating
// type: 'ecommerce' | 'service'
export const fetchPartnerRatingThunk = createAsyncThunk(
    'rating/fetchPartnerRatingThunk',
    async ({ type, partnerId }, { rejectWithValue }) => {
        try {
            // console.log(`📡 [RatingSlice] Fetching rating for Type: ${type}, PartnerID: ${partnerId}`);
            // Endpoint: getPartnerAverageRating?type=service&partnerId=69cccb77fa77d8d616107aa5
            const response = await getApi(`getPartnerAverageRating?type=${type}&partnerId=${partnerId}`);
            
            if (response?.data?.success) {
                return response.data.data;
            } else {
                return rejectWithValue(response?.data?.message || "Failed to fetch rating");
            }
        } catch (error) {
            // console.log("❌ [RatingSlice] Fetch Error:", error);
            return rejectWithValue(error?.message || "Network error");
        }
    }
);

const ratingSlice = createSlice({
    name: "rating",
    initialState,
    reducers: {
        resetRating: (state) => {
            state.averageRating = 0;
            state.count = 0;
            state.status = 'idle';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPartnerRatingThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPartnerRatingThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.averageRating = payload?.averageRating || 0;
                state.count = payload?.count || 0;
            })
            .addCase(fetchPartnerRatingThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { resetRating } = ratingSlice.actions;
export default ratingSlice.reducer;
