import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi, postApi, putMediaApi, clearTokenCache, setTokenCache, postMediaApi } from "../../services/api";
import { getSecureItem, deleteSecureItem, setSecureItem, clearAllSecureItems } from "../../services/storage/keychain";
// ✅ Import cache utilities for user profile caching and clearing on logout
import { getFromMemoryCache, saveToMemoryCache, clearAllMemoryCache, clearAllAsyncCache, clearMemoryCache } from "../../utils/cacheManager";
// import { persistor } from "../../store";


const initialState = {
    user: null,
    token: null,
    id: null,
    partnerProfile: null,
    cacheData: null,
    status: "idle",
    error: null,
};


export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { dispatch }) => {
        try {
            // ✅ DELETE ALL SECURE ITEMS ON LOGOUT (Token, ID, VendorType, etc.)
            await clearAllSecureItems();

            // ✅ PURGE REDUX PERSIST STORAGE is now handled via root reducer reset
            // or by resetting individual slices to initialState

            clearTokenCache();
            clearAllMemoryCache();
            return true;
        } catch (error) {
            // console.log("Logout Error:", error);
        }
    }
);

export const sendOtp = createAsyncThunk(
    "auth/sendOtpThunk",
    async (data, { rejectWithValue }) => {
        try {
            const res = await postApi("partnerLogin", data);
            // console.log("API Response sendOtp data -->", res?.data);
            return res?.data;
        } catch (error) {
            // console.log("Error code -->", error?.code);
            return rejectWithValue(error);
        }
    }
);

export const verifyOtp = createAsyncThunk(
    "auth/verifyOtpThunk",
    async (data, { rejectWithValue }) => {
        try {
            const res = await postApi("partnerVerify", data);
            // console.log("API Response verifyOtp data -->", res?.data);
            return res?.data;
        } catch (error) {
            // console.log("Error code -->", error?.code);
            return rejectWithValue(error);
        }
    }
);

export const createPartnerProfileThunk = createAsyncThunk(
    'auth/createPartnerProfileThunk',
    async ({ userId, data }, { rejectWithValue }) => {
        try {
            // ✅ Real API call for partner profile creation with userId in URL
            const res = await postMediaApi(`createPartnerProfile`, data);
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to create profile");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const getPartnerProfileThunk = createAsyncThunk(
    'auth/getPartnerProfileThunk',
    async (_, { getState, rejectWithValue }) => {
        try {
            let rawId = getState().homelyx_auth?.id;

            // ✅ Clean ID: Ensure it's exactly 24 chars (Mongo ObjectID length)
            let userId = rawId ? String(rawId).trim().substring(0, 24) : null;

            // ✅ FALLBACK: If not in state, try reading directly from storage
            if (!userId) {
                const resId = await getSecureItem({ service: "USER_ID" });
                userId = resId?.value ? String(resId.value).trim().substring(0, 24) : null;
                // console.log("📂 [AuthSlice] ID Fallback from Storage:", userId);
            }

            // console.log("🔍 [AuthSlice] Fetching Profile for Clean ID:", userId);

            if (!userId) {
                // console.log("⚠️ [AuthSlice] Fetching aborted: No User ID available anywhere");
                return rejectWithValue("User ID not found");
            }

            const res = await getApi(`getBypartnerProfileByUserId/${userId}`);
            // console.log("📡 [AuthSlice] Get Profile Response Success:", res?.data?.success);
            
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch profile");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);


export const putUpdateUserThunk = createAsyncThunk(
    'auth/putUpdateUserThunk',
    async ({ userId, data }, { rejectWithValue }) => {
        try {
            // ✅ Sanitize ID: Ensure it's exactly 24 chars (Mongo ObjectID length)
            const cleanId = String(userId).trim().substring(0, 24);
            
            // ✅ EXACT mapping to Postman: fullName, email, image
            const payload = {
                fullName: data.fullName,
                email: data.email,
                image: data.selfie // Maps to 'image' for this specific endpoint
            };

            // console.log("📡 [AuthSlice] Update User Request ID:", cleanId);
            const res = await putMediaApi(`updateUser/${cleanId}`, payload);
            // console.log("📡 [AuthSlice] Update User Response:", res?.data);
            
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "User update failed");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);


export const updatePartnerProfileThunk = createAsyncThunk(
    'auth/updatePartnerProfileThunk',
    async ({ partnerProfileId, data }, { rejectWithValue }) => {
        try {
            // ✅ Correct Mapping: Server expects 'name' for the PartnerProfile record
            const payload = {
                ...data,
                name: data.fullName // Ensure 'name' is populated from 'fullName'
            };
            
            // ✅ Clean ID: Ensure 24-char ObjectID
            const cleanId = String(partnerProfileId).trim().substring(0, 24);

            // console.log("📡 [AuthSlice] Update Partner Profile Request ID:", cleanId);
            const res = await putMediaApi(`updatePartnerProfile/${cleanId}`, payload);
            
            // console.log("📡 [AuthSlice] Update Partner Profile Response:", res?.data);
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Update failed");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setToken: (state, { payload }) => {
            state.token = payload;
        },
        setId: (state, { payload }) => {
            // ✅ Sanitize ID: Ensure it's exactly 24 chars (Mongo ObjectID length)
            const cleanId = payload ? String(payload).trim().substring(0, 24) : null;
            state.id = cleanId;
            // Also persist ID when manually set
            if (cleanId) setSecureItem({ service: "USER_ID", value: cleanId });
        },
        setUser: (state, { payload }) => {
            state.user = payload;
        },
        setPartnerProfile: (state, { payload }) => {
            state.partnerProfile = payload;
            // Persist vendorType if available
            if (payload?.vendorType) {
                setSecureItem({ service: "VENDOR_TYPE", value: payload.vendorType });
            }
        },
    },
    extraReducers: (builder) => {
        builder
            // SEND OTP
            .addCase(sendOtp.pending, (state) => {
                state.status = "loading";
            })
            .addCase(sendOtp.fulfilled, (state, { payload }) => {
                state.status = "succeeded";
            })
            .addCase(sendOtp.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })

            // VERIFY OTP
            .addCase(verifyOtp.pending, (state) => {
                state.status = "loading";
            })
            .addCase(verifyOtp.fulfilled, (state, { payload }) => {
                const accessToken = payload?.data?.token;
                state.status = "succeeded";
                state.token = accessToken || null;
                // ✅ Try multiple ID fields to be safe
                state.id = payload?.data?._id || payload?.data?.id || payload?.userId || null;
                state.user = payload?.data || null;
                // console.log("🔑 [AuthSlice] Login Success - Captured ID:", state.id);
                // ✅ Capture partnerProfile if it exists in the login/verify response
                state.partnerProfile = payload?.partnerProfile || payload?.data?.partnerProfile || null;

                // ✅ PERSIST BOTH TOKEN AND ID
                if (accessToken) {
                    setSecureItem({ service: "ACCESS_TOKEN", value: accessToken });
                    if (setTokenCache) setTokenCache(accessToken);
                }
                if (state.id) {
                    setSecureItem({ service: "USER_ID", value: state.id });
                }
            })
            .addCase(verifyOtp.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })

            // LOGOUT
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.id = null;
                state.partnerProfile = null;
                state.status = "idle";
            })

            // UPDATE USER
            .addCase(putUpdateUserThunk.pending, (state) => {
                state.status = "loading";
            })
            .addCase(putUpdateUserThunk.fulfilled, (state, { payload }) => {
                state.status = "succeeded";
                state.user = payload?.data || null;
            })
            .addCase(putUpdateUserThunk.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload || "Can not Update User Profile";
            })

            // CREATE PARTNER PROFILE
            .addCase(createPartnerProfileThunk.pending, (state) => {
                state.status = "loading";
            })
            .addCase(createPartnerProfileThunk.fulfilled, (state, { payload }) => {
                state.status = "succeeded";
                state.partnerProfile = payload?.data || null;
                // ✅ Persist vendorType
                if (state.partnerProfile?.vendorType) {
                    setSecureItem({ service: "VENDOR_TYPE", value: state.partnerProfile.vendorType });
                }
                // console.log("✅ [AuthSlice] Partner Profile Created/Updated - ID:", state.partnerProfile?._id);
            })
            .addCase(createPartnerProfileThunk.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })

            // GET PARTNER PROFILE
            .addCase(getPartnerProfileThunk.pending, (state) => {
                // Background refresh
            })
            .addCase(getPartnerProfileThunk.fulfilled, (state, { payload }) => {
                state.status = "succeeded";
                state.partnerProfile = payload?.data || null;
                // ✅ Persist vendorType
                if (state.partnerProfile?.vendorType) {
                    setSecureItem({ service: "VENDOR_TYPE", value: state.partnerProfile.vendorType });
                }
                // console.log("✅ [AuthSlice] SERVER DATA RECEIVED:", {
                //     status: state.partnerProfile?.idDocument?.status,
                //     userId: state.partnerProfile?.userId
                // });
            })
            .addCase(getPartnerProfileThunk.rejected, (state, action) => {
                state.error = action.payload;
            })

            // UPDATE PARTNER PROFILE
            .addCase(updatePartnerProfileThunk.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updatePartnerProfileThunk.fulfilled, (state, { payload }) => {
                state.status = "succeeded";
                state.partnerProfile = payload?.data || null;
                // ✅ Persist vendorType
                if (state.partnerProfile?.vendorType) {
                    setSecureItem({ service: "VENDOR_TYPE", value: state.partnerProfile.vendorType });
                }
                // console.log("✅ [AuthSlice] Partner Profile Updated Successfully");
            })
            .addCase(updatePartnerProfileThunk.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
    },
});

export const { setToken, setId, setUser, setPartnerProfile } = authSlice.actions;

export default authSlice.reducer;
