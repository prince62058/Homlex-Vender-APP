/**
 * @format
 */
import 'react-native-gesture-handler';
import { AppRegistry, LogBox, Text, TextInput } from 'react-native';
import { ViewPropTypes } from 'deprecated-react-native-prop-types';
import App from './src/App';
import NotificationService from './src/notifications/NotificationService';

// 🔔 Background message handler — app killed/background state ke liye
// IMPORTANT: Ye App.js se pehle register hona chahiye
NotificationService.setBackgroundMessageHandler();


// Resolve ViewPropTypes deprecation warning
if (!global.ViewPropTypes) {
    global.ViewPropTypes = ViewPropTypes;
}

// 🔒 GLOBAL FONT SCALE LOCKDOWN: Hard-force scale to 1.0
// This is the most reliable way to disable font scaling across all React Native versions
// It affects all Text and TextInput components in the app
if (Text.defaultProps == null) Text.defaultProps = {};
Text.defaultProps.allowFontScaling = false;
Text.defaultProps.maxFontSizeMultiplier = 1;

if (TextInput.defaultProps == null) TextInput.defaultProps = {};
TextInput.defaultProps.allowFontScaling = false;
TextInput.defaultProps.maxFontSizeMultiplier = 1;

// Re-override to ensure sticky assignment
Text.defaultProps = { ...Text.defaultProps, allowFontScaling: false, maxFontSizeMultiplier: 1 };
TextInput.defaultProps = { ...TextInput.defaultProps, allowFontScaling: false, maxFontSizeMultiplier: 1 };

// 🔇 TERMINAL CLEANUP: Final silence for persistent console noise
const originalWarn = console.warn;
console.warn = (...args) => {
    const warning = args.join(' ');
    if (
        warning.includes('ViewPropTypes will be removed') ||
        warning.includes('all other PropTypes') ||
        warning.includes('EventEmitter.removeListener') ||
        warning.includes('useNativeDriver')
    ) {
        return;
    }
    originalWarn(...args);
};

// Suppress common React Native warnings on screen
LogBox.ignoreLogs([
    'ViewPropTypes will be removed from React Native',
    'all other PropTypes',
    'EventEmitter.removeListener',
    'new NativeEventEmitter()',
    'useNativeDriver',
    'AsyncStorage has been extracted',
    'React Hook useSelector has an unnecessary dependency',
    'Non-serializable values were found in the navigation state',
]);

// ✅ Hardcode registration to match app.json and native MainActivity.java exactly
// This prevents 'app not registered' errors from delayed app.json loading
AppRegistry.registerComponent("Easy Solutions Partner", () => App);
