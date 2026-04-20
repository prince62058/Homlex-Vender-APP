import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from "@react-navigation/native";
import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import Root from "./Root";
import { persistor, store } from "./redux/homelyx/store";
import NoInternetModal from "./component/NoInternetModal";
import NotificationService from "./notifications/NotificationService";
import FileViewer from 'react-native-file-viewer';

// Safely import BootSplash (it can sometimes fail in certain environments)
let RNBootSplash;
try {
  RNBootSplash = require("react-native-bootsplash").default;
} catch (e) {
  // console.warn("BootSplash not found or failed to load", e);
}

const App = () => {
  useEffect(() => {
    // BootSplash hide
    if (RNBootSplash && typeof RNBootSplash.hide === 'function') {
      RNBootSplash.hide({ fade: true }).catch(e => console.log("Splash hide error", e));
    }

    // 🔔 Firebase Notifications Initialize
    NotificationService.initialize(
      // 1. FCM Token mila — backend ko bhejo
      (token) => {
        console.log('📱 [App] FCM Token received:', token);
        // TODO: Yahan backend API call karo token save karne ke liye
        // Example: dispatch(saveFCMToken(token));
      },
      // 2. Foreground notification aayi
      (remoteMessage) => {
        // console.log('📩 [App] Foreground notification:', remoteMessage?.notification?.title);
        // TODO: Local notification ya custom toast show karo
      },
      // 3. Notification tap se app open hua
      (data) => {
        if (data?.type === 'file_viewer' && data?.filePath) {
          FileViewer.open(data.filePath, { showOpenWithDialog: true }).catch(err => {
            console.log("❌ [App] Error opening file:", err);
          });
        }
      }
    );
  }, []);

  // CRITICAL: Ensure store exists before rendering Provider
  if (!store) {
    // console.error("❌ [App] Store is undefined! App cannot start.");
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        {persistor ? (
          <PersistGate loading={null} persistor={persistor}>
            <NavigationContainer>
              <Root />
              <NoInternetModal />
            </NavigationContainer>
          </PersistGate>
        ) : (
          <NavigationContainer>
            <Root />
            <NoInternetModal />
          </NavigationContainer>
        )}
      </Provider>
    </GestureHandlerRootView>
  );
};

export default App;
