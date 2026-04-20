import React, { memo } from 'react';
import { StatusBar } from 'react-native';
import { useTheme } from '../../utils/useTheme';
import { useIsFocused } from '@react-navigation/native';

/**
 * Shared AppStatusBar — replaces the repeated pattern:
 *   <StatusBar backgroundColor={themeMode.background} barStyle={isDark ? "light-content" : "dark-content"} />
 *
 * Usage: <AppStatusBar />
 * Optionally override: <AppStatusBar translucent={false} />
 */
const AppStatusBar = memo(({ translucent = false, ...rest }) => {
    const { isDark, themeMode } = useTheme();
    const isFocused = useIsFocused();

    if (!isFocused) {
        return null;
    }

    return (
        <StatusBar
            backgroundColor={themeMode.background}
            barStyle={isDark ? 'light-content' : 'dark-content'}
            translucent={translucent}
            {...rest}
        />
    );
});


export default AppStatusBar;
