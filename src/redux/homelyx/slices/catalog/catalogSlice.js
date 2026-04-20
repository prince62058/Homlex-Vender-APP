import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApi, postMediaApiAdd, putApi } from "../../services/api";

const initialState = {
    categories: [],
    brands: [],
    allBrands: [],  // all brands (unfiltered) for filter chips
    allProducts: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    selectedProductDetail: null,
    // Pagination data
    page: 1,
    totalPages: 1,
    hasMore: true,
    isFetchingMore: false,
    cities: [],
    // Partner Categories (Services)
    partnerCategories: [],
    // Partner Services Dash Data
    partnerServices: [],
    servicePage: 1,
    serviceTotalPages: 1,
    isFetchingMoreServices: false,
    selectedServiceDetail: null,
    // Category sizes cache: { [categoryId]: ['kg','ltr'] }
    categorySizes: {},
    categorySizesStatus: 'idle',
};

// Fetch Category Sizes
export const fetchCategorySizesThunk = createAsyncThunk(
    'catalog/fetchCategorySizes',
    async (categoryId, { rejectWithValue }) => {
        try {
            const res = await getApi(`eCommerce/getCategorySizes/${categoryId}`);
            if (res?.data?.success) {
                return { categoryId, sizes: (res.data.data?.sizes || []).map(s => String(s)) };
            } else {
                return rejectWithValue(res?.data?.message || 'Failed to fetch category sizes');
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);
// 1. Fetch Categories (Vendor)
export const fetchCategoriesThunk = createAsyncThunk(
    "catalog/fetchCategories",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getApi("eCommerce/getAllCategory?disable=false");
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch categories");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 1.2 Fetch Partner Categories (Services)
export const fetchPartnerCategoriesThunk = createAsyncThunk(
    "catalog/fetchPartnerCategories",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getApi("getAllNullPcategory-partner");
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch partner categories");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 1.1 Fetch Cities
export const fetchCitiesThunk = createAsyncThunk(
    "catalog/fetchCities",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getApi("getAllCity");
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch cities");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 2. Fetch Brands by Category
export const fetchBrandsByCategoryThunk = createAsyncThunk(
    "catalog/fetchBrands",
    async (categoryId, { rejectWithValue }) => {
        try {
            const res = await getApi(`getAllBrand/${categoryId}`);
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch brands");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 2.1 Fetch ALL Brands for filter bar (optional categoryId filter)
export const fetchAllBrandsThunk = createAsyncThunk(
    "catalog/fetchAllBrands",
    async (categoryId = null, { rejectWithValue }) => {
        try {
            // ⚠️ Backend uses path param for category-specific: getAllBrand/:categoryId
            // For all brands (no category): getAllBrands?disable=false
            const url = categoryId
                ? `getAllBrand/${categoryId}`
                : `getAllBrands?disable=false`;
            const res = await getApi(url);
            const data = res?.data?.data || res?.data;
            if (Array.isArray(data)) {
                return data;
            } else if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch brands");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 3. Create Product
export const createProductThunk = createAsyncThunk(
    "catalog/createProduct",
    async (formData, { rejectWithValue }) => {
        try {
            // console.log("📡 [createProductThunk] Received formData:", formData);
            const res = await postMediaApiAdd("eCommerce/createProduct", formData);
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to create product");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 3.1 Create Service (Partner Category)
export const createServiceThunk = createAsyncThunk(
    "catalog/createService",
    async (formData, { rejectWithValue }) => {
        try {
            const res = await postMediaApiAdd("partner/createCategory", formData);
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to create service");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 3.2 Update Service (Partner Category)
export const updateServiceThunk = createAsyncThunk(
    "catalog/updateService",
    async ({ categoryId, partnerProfileId, formData }, { rejectWithValue }) => {
        try {
            // console.log(`📡 [updateService] Calling for CID: ${categoryId}, PID: ${partnerProfileId}`);
            // Use putApi with multipart/form-data as per pattern
            const res = await putApi(`partner/updateCategory/${categoryId}/${partnerProfileId}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to update service");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 3.3 Fetch Single Service Detail
export const fetchServiceDetailThunk = createAsyncThunk(
    "catalog/fetchServiceDetail",
    async (categoryId, { rejectWithValue }) => {
        try {
            const res = await getApi(`partner/categorie-detail/${categoryId}`);
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch service details");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 4. Fetch Products by Partner (with optional filters)
export const fetchProductsThunk = createAsyncThunk(
    "catalog/fetchProducts",
    async (filters, { rejectWithValue }) => {
        try {
            const page = filters?.page || 1;
            const limit = 10;
            let url = `eCommerce/getAllProductByPartnerId?page=${page}&limit=${limit}`;

            if (filters?.categoryId) url += `&categoryId=${filters.categoryId}`;
            if (filters?.brandId) url += `&brandId=${filters.brandId}`;
            if (filters?.status && filters.status !== 'ALL') url += `&status=${filters.status}`;
            if (filters?.disable !== undefined && filters?.disable !== 'ALL') url += `&disable=${filters.disable}`;

            // console.log("📡 [fetchProducts] Calling URL:", url);
            const res = await getApi(url);
            if (res?.data?.success) {
                return res?.data; // Return the whole response object to get pagination info
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch products");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 5. Fetch Single Product Detail for Edit
export const fetchProductDetailThunk = createAsyncThunk(
    "catalog/fetchProductDetail",
    async (productId, { rejectWithValue }) => {
        try {
            const res = await getApi(`eCommerce/getProduct-partner/${productId}`);
            if (res?.data?.success) {
                return res?.data?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch product details");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

// 6. Update Product
export const updateProductThunk = createAsyncThunk(
    "catalog/updateProduct",
    async ({ productId, formData }, { rejectWithValue }) => {
        try {
            // console.log("📡 [updateProduct] Calling for ID:", formData);
            const res = await putApi(`eCommerce/updateProduct/${productId}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to update product");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const fetchPartnerServicesThunk = createAsyncThunk(
    "catalog/fetchPartnerServices",
    async ({ partnerProfileId, status, categoryId, page = 1 }, { rejectWithValue }) => {
        try {
            let url = `partner/myCategories/${partnerProfileId}?page=${page}&limit=10`;
            if (status && status !== 'All') {
                url += `&categoryStatus=${status.toLowerCase()}`;
            }
            if (categoryId && categoryId !== 'All') {
                url += `&pCategoryId=${categoryId}`;
            }

            // console.log("📡 [fetchPartnerServices] Calling URL:", url);
            const res = await getApi(url);
            if (res?.data?.success) {
                return res?.data;
            } else {
                return rejectWithValue(res?.data?.message || "Failed to fetch services");
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

const catalogSlice = createSlice({
    name: "catalog",
    initialState,
    reducers: {
        clearCatalogError: (state) => {
            state.error = null;
        },
        resetCatalogStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // CATEGORIES
            .addCase(fetchCategoriesThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchCategoriesThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.categories = payload || [];
            })
            .addCase(fetchCategoriesThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // CITIES
            .addCase(fetchCitiesThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchCitiesThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.cities = payload || [];
            })
            .addCase(fetchCitiesThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // PARTNER CATEGORIES
            .addCase(fetchPartnerCategoriesThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPartnerCategoriesThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.partnerCategories = payload || [];
            })
            .addCase(fetchPartnerCategoriesThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // BRANDS
            .addCase(fetchBrandsByCategoryThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchBrandsByCategoryThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.brands = payload || [];
            })
            .addCase(fetchBrandsByCategoryThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // ALL BRANDS (filter bar)
            .addCase(fetchAllBrandsThunk.pending, (state) => {
                // silent load — don't change global status
            })
            .addCase(fetchAllBrandsThunk.fulfilled, (state, { payload }) => {
                state.allBrands = Array.isArray(payload) ? payload : [];
            })
            .addCase(fetchAllBrandsThunk.rejected, (state, action) => {
                state.allBrands = [];
            })

            // CREATE PRODUCT
            .addCase(createProductThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(createProductThunk.fulfilled, (state) => {
                state.status = 'succeeded';
            })
            .addCase(createProductThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // CREATE SERVICE
            .addCase(createServiceThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(createServiceThunk.fulfilled, (state) => {
                state.status = 'succeeded';
            })
            .addCase(createServiceThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // UPDATE SERVICE
            .addCase(updateServiceThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(updateServiceThunk.fulfilled, (state) => {
                state.status = 'succeeded';
            })
            .addCase(updateServiceThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // FETCH PRODUCTS
            .addCase(fetchProductsThunk.pending, (state, action) => {
                const isFirstPage = !action.meta.arg?.page || action.meta.arg.page === 1;
                if (isFirstPage) {
                    state.status = 'loading';
                } else {
                    state.isFetchingMore = true;
                }
            })
            .addCase(fetchProductsThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.isFetchingMore = false;

                const { data, pagination } = payload;
                if (pagination.page === 1) {
                    state.allProducts = data || [];
                } else {
                    state.allProducts = [...state.allProducts, ...(data || [])];
                }

                state.page = pagination.page;
                state.totalPages = pagination.totalPages;
                state.hasMore = pagination.page < pagination.totalPages;
            })
            .addCase(fetchProductsThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.isFetchingMore = false;
                state.error = action.payload;
            })

            // FETCH PRODUCT DETAIL
            .addCase(fetchProductDetailThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProductDetailThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.selectedProductDetail = payload;
            })
            .addCase(fetchProductDetailThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // CATEGORY SIZES
            .addCase(fetchCategorySizesThunk.pending, (state) => {
                state.categorySizesStatus = 'loading';
            })
            .addCase(fetchCategorySizesThunk.fulfilled, (state, { payload }) => {
                state.categorySizesStatus = 'succeeded';
                if (payload?.categoryId) {
                    state.categorySizes[payload.categoryId] = payload.sizes || [];
                }
            })
            .addCase(fetchCategorySizesThunk.rejected, (state, action) => {
                state.categorySizesStatus = 'failed';
            })

            // UPDATE PRODUCT
            .addCase(updateProductThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(updateProductThunk.fulfilled, (state) => {
                state.status = 'succeeded';
            })
            .addCase(updateProductThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })

            // FETCH PARTNER SERVICES
            .addCase(fetchPartnerServicesThunk.pending, (state, action) => {
                const isFirstPage = !action.meta.arg?.page || action.meta.arg.page === 1;
                if (isFirstPage) {
                    state.status = 'loading';
                } else {
                    state.isFetchingMoreServices = true;
                }
            })
            .addCase(fetchPartnerServicesThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.isFetchingMoreServices = false;

                const { data, pagination } = payload;
                if (pagination.currentPage === 1) {
                    state.partnerServices = data || [];
                } else {
                    state.partnerServices = [...state.partnerServices, ...(data || [])];
                }

                state.servicePage = pagination.currentPage;
                state.serviceTotalPages = pagination.totalPages;
            })
            .addCase(fetchPartnerServicesThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.isFetchingMoreServices = false;
                state.error = action.payload;
            })

            // FETCH SERVICE DETAIL
            .addCase(fetchServiceDetailThunk.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchServiceDetailThunk.fulfilled, (state, { payload }) => {
                state.status = 'succeeded';
                state.selectedServiceDetail = payload;
            })
            .addCase(fetchServiceDetailThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { clearCatalogError, resetCatalogStatus } = catalogSlice.actions;
export default catalogSlice.reducer;
