import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { injectStore } from './services/api'

// ✅ Direct Imports from individual reducer files to avoid naming conflicts and undefined imports
import locationReducer from '../reducers/location'
import homeReducer from '../reducers/home'
import companyReducer from '../reducers/company'
import chatReducer from '../reducers/chat'
import authSliceReducer from './slices/auth/authSlice'
import catalogSliceReducer from './slices/catalog/catalogSlice'
import walletSliceReducer from './slices/wallet/walletSlice'
import orderSliceReducer from './slices/orders/orderSlice'
import bookingSliceReducer from './slices/bookings/bookingSlice'
import companySliceReducer from './slices/company/companySlice'
import bankSliceReducer from './slices/bank/bankSlice'
import ratingSliceReducer from './slices/rating/ratingSlice'

const rootReducer = combineReducers({
    homelyx_auth: authSliceReducer,
    homelyx_catalog: catalogSliceReducer,
    homelyx_wallet: walletSliceReducer,
    homelyx_orders: orderSliceReducer,
    homelyx_bookings: bookingSliceReducer,
    homelyx_company: companySliceReducer,
    homelyx_bank: bankSliceReducer,
    homelyx_rating: ratingSliceReducer,
    location: locationReducer,
    home: homeReducer,
    company: companyReducer,
    chat: chatReducer
})

const persistConfig = {
    key: 'homelyx-root-v2', // Incremented key to force a clean slate from corrupted state
    storage: AsyncStorage,
    whitelist: ['homelyx_auth', 'location', 'home', 'company', 'chat', 'homelyx_company', 'homelyx_bookings']
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
})

const persistor = persistStore(store)
// console.log("✅ [Store] Homelyx Redux Store Initialized - ID: HLX-FINAL-FIX");
injectStore(store)

export {
    persistor, store
}
