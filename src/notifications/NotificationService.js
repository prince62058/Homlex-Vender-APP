import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, AndroidVisibility } from '@notifee/react-native';
import { Platform, PermissionsAndroid } from 'react-native';

// ─── Channel IDs ─────────────────────────────────────────────────────────────
export const CHANNEL_IDS = {
  DEFAULT: 'homelyx_default',
  ORDERS: 'homelyx_orders',
  PROMOTIONS: 'homelyx_promotions',
};

class NotificationService {
  /**
   * 📢 Android Notification Channels banao
   * Android 8+ (API 26+) mein zaroori hai
   */
  async createChannels() {
    if (Platform.OS !== 'android') return;

    try {
      // 1. Default Channel
      await notifee.createChannel({
        id: CHANNEL_IDS.DEFAULT,
        name: 'General Notifications',
        description: 'App ki aam notifications',
        importance: AndroidImportance.HIGH,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'default',
        vibration: true,
        vibrationPattern: [300, 500],
        lights: true,
        lightColor: '#FF6B35',
      });

      // 2. Orders Channel
      await notifee.createChannel({
        id: CHANNEL_IDS.ORDERS,
        name: 'Order Updates',
        description: 'Nayi orders aur order status updates',
        importance: AndroidImportance.HIGH,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'default',
        vibration: true,
        vibrationPattern: [200, 300, 200, 300],
        lights: true,
        lightColor: '#4CAF50',
      });

      // 3. Promotions Channel
      await notifee.createChannel({
        id: CHANNEL_IDS.PROMOTIONS,
        name: 'Offers & Promotions',
        description: 'Special offers aur promotions',
        importance: AndroidImportance.DEFAULT,
        visibility: AndroidVisibility.PUBLIC,
        sound: 'default',
        vibration: false,
      });

      console.log('✅ [FCM] Notification channels created successfully');
    } catch (error) {
      // console.log('❌ [FCM] Channel creation error:', error);
    }
  }

  /**
   * 📣 Local Notification display karo (Foreground ke liye)
   */
  async displayNotification(remoteMessage) {
    try {
      const { notification, data } = remoteMessage;

      // Channel decide karo data ke basis par
      let channelId = CHANNEL_IDS.DEFAULT;
      if (data?.type === 'order') channelId = CHANNEL_IDS.ORDERS;
      else if (data?.type === 'promotion') channelId = CHANNEL_IDS.PROMOTIONS;

      await notifee.displayNotification({
        title: notification?.title || 'Homelyx Partner',
        body: notification?.body || '',
        data: data || {},
        android: {
          channelId,
          smallIcon: 'ic_notification',        // ✅ drawable/ic_notification.xml — pure white bell
          largeIcon: '@mipmap/ic_launcher',     // App icon (large, circular)
          color: '#FF6B35',                     // Background color behind small icon
          pressAction: { id: 'default' },
          importance: AndroidImportance.HIGH,
          showTimestamp: true,
        },
        ios: {
          sound: 'default',
        },
      });
    } catch (error) {
      // console.log('❌ [FCM] Display notification error:', error);
    }
  }

  /**
   * 🔑 Permission maango user se
   * Android 13+ mein PermissionsAndroid.request() zaroori hai
   * iOS mein messaging().requestPermission() kaam karta hai
   */
  async requestPermission() {
    try {
      if (Platform.OS === 'android') {
        // Android 13+ (API 33+) ke liye runtime permission dialog
        if (Platform.Version >= 33) {
          const result = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            {
              title: 'Notification Permission',
              message:
                'Homelyx Partner ko notifications ki permission do taaki aap orders ke baare mein update rehein.',
              buttonPositive: 'Allow',
              buttonNegative: 'Deny',
            }
          );
          const granted = result === PermissionsAndroid.RESULTS.GRANTED;
          // console.log(
          // granted
          //   ? '✅ [FCM] Android 13+ Notification permission granted'
          //   : '⚠️ [FCM] Android 13+ Notification permission denied'
          // );
          return granted;
        } else {
          // Android 12 aur niche — automatically granted
          // console.log('✅ [FCM] Android <13: Notification permission auto-granted');
          return true;
        }
      }

      // iOS ke liye
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      // console.log(
      // enabled
      //   ? '✅ [FCM] iOS Notification permission granted'
      //   : '⚠️ [FCM] iOS Notification permission denied'
      // );
      return enabled;
    } catch (error) {
      // console.log('❌ [FCM] Permission error:', error);
      return false;
    }
  }

  /**
   * 🔑 FCM Token fetch karo
   */
  async getFCMToken() {
    try {
      if (Platform.OS === 'ios') {
        const apnsToken = await messaging().getAPNSToken();
        if (!apnsToken) {
          console.warn('⚠️ [FCM] APNS token not available');
        }
      }

      const fcmToken = await messaging().getToken();

      if (fcmToken) {
        console.log('🔑 [FCM] Token:', fcmToken);
        return fcmToken;
      } else {
        // console.log('⚠️ [FCM] Token not available');
        return null;
      }
    } catch (error) {
      console.log('❌ [FCM] Token fetch error:', error);
      return null;
    }
  }

  /**
   * 🔄 Smart Token Sync — local se compare karo
   * - First time   → token return karo + save karo
   * - Token change → naya token return karo + update karo
   * - Same token   → null return karo (backend call ki zaroorat nahi)
   */
  async getSyncedToken() {
    try {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      const FCM_TOKEN_KEY = 'FCM_TOKEN_CACHE';

      // 1. Current FCM token lo
      const currentToken = await this.getFCMToken();
      if (!currentToken) return null;

      // 2. Locally saved token lo
      const savedToken = await AsyncStorage.getItem(FCM_TOKEN_KEY);

      // 3. Compare karo
      if (savedToken === currentToken) {
        // console.log('✅ [FCM] Token unchanged — backend call skip karega');
        return null; // same hai, send mat karo
      }

      // 4. Naya / changed token — save karo aur return karo
      await AsyncStorage.setItem(FCM_TOKEN_KEY, currentToken);
      // console.log(savedToken
      //   ?'🔄 [FCM] Token changed — backend update karega'
      //   : '🆕 [FCM] First time token — backend save karega'
      // );
      return currentToken;

    } catch (error) {
      // console.log('❌ [FCM] getSyncedToken error:', error);
      return null;
    }
  }

  /**
   * 🔄 Token refresh listener
   */
  onTokenRefresh(callback) {
    return messaging().onTokenRefresh(newToken => {
      console.log('🔄 [FCM] Token refreshed:', newToken);
      if (callback) callback(newToken);
    });
  }

  /**
   * 📩 Foreground notification handler
   */
  onForegroundMessage(callback) {
    return messaging().onMessage(async remoteMessage => {
      // console.log('📩 [FCM] Foreground message:', JSON.stringify(remoteMessage));
      // Foreground mein automatically notifee se show karo
      await this.displayNotification(remoteMessage);
      if (callback) callback(remoteMessage);
    });
  }

  /**
   * 📦 Background message handler — index.js mein call karo
   */
  setBackgroundMessageHandler() {
    // 1. Firebase Background Handler
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      // console.log('📦 [FCM] Background message:', JSON.stringify(remoteMessage));
    });

    // 2. Notifee Background Handler (Crucial for silencing OR clicking notifications in background)
    notifee.onBackgroundEvent(async ({ type, detail }) => {
      const { notification, pressAction } = detail;

      // EventType.PRESS = 1
      if (type === 1 && notification?.data?.type === 'file_viewer') {
        const filePath = notification.data.filePath;
        if (filePath) {
          // Note: On some Android versions, we might need to use a library that handles intents
          // for headless tasks, but usually Notifee will bring the app to foreground.
          // For now, we just ensure the handler is registered to stop the warning.
        }
      }
    });
  }

  /**
   * 🚀 App killed state — notification tap se open hone par
   */
  async getInitialNotification() {
    try {
      const remoteMessage = await messaging().getInitialNotification();
      if (remoteMessage) {
        // console.log('🚀 [FCM] App opened from killed state:', JSON.stringify(remoteMessage));
        return remoteMessage;
      }
      return null;
    } catch (error) {
      // console.log('❌ [FCM] Initial notification error:', error);
      return null;
    }
  }

  /**
   * 📲 App background state — notification tap se open hone par
   */
  onNotificationOpenedApp(callback) {
    return messaging().onNotificationOpenedApp(remoteMessage => {
      // console.log('📲 [FCM] App opened from background:', JSON.stringify(remoteMessage));
      if (callback) callback(remoteMessage);
    });
  }

  /**
   * 🔔 Notifee foreground service event handler
   */
  setForegroundEventHandler(onNavigation) {
    return notifee.onForegroundEvent(({ type, detail }) => {
      // EventType.PRESS = 1
      if (type === 1) {
        // console.log('👆 [Notifee] Notification pressed:', detail?.notification?.data);
        if (onNavigation) onNavigation(detail?.notification?.data);
      }
    });
  }

  /**
   * ✅ Sab kuch ek saath initialize karo
   */
  async initialize(onTokenReceived, onMessageReceived, onNotificationTapped) {
    try {
      // 1. Channels banao (Android 8+)
      await this.createChannels();

      // 2. Permission maango
      const hasPermission = await this.requestPermission();
      if (!hasPermission) return;

      // 3. FCM Token lo
      const token = await this.getFCMToken();
      if (token && onTokenReceived) {
        onTokenReceived(token);
      }

      // 4. Token refresh listener
      this.onTokenRefresh(newToken => {
        if (onTokenReceived) onTokenReceived(newToken);
      });

      // 5. Foreground messages
      this.onForegroundMessage(onMessageReceived);

      // 6. Notifee foreground tap event
      this.setForegroundEventHandler(onNotificationTapped);

      // 7. Background se app open
      this.onNotificationOpenedApp(onNotificationTapped);

      // 8. Killed state se app open
      const initialNotification = await this.getInitialNotification();
      if (initialNotification && onNotificationTapped) {
        onNotificationTapped(initialNotification?.data);
      }

      // console.log('✅ [FCM] NotificationService initialized successfully');
    } catch (error) {
      // console.error('❌ [FCM] Initialization error:', error);
    }
  }
}

export default new NotificationService();
