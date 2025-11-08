import { configureStore, combineReducers } from '@reduxjs/toolkit';
import userReducer from './user/userSlice';
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web

// 1️Combine all reducers (if you have multiple slices)
const rootReducer = combineReducers({
  user: userReducer,
});

// 2️ Create persist config
const persistConfig = {
  key: 'root',     // key in localStorage
  version: 1,      // optional, for future migrations
  storage,         // storage method
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4️ Create store
export const store = configureStore({
  reducer: persistedReducer,   //  use the persistedReducer directly
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // disable serialization warnings for redux-persist
    }),
});

// Create persistor
export const persistor = persistStore(store);
