import React from 'react'
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { connect } from 'react-redux';
import { useTheme } from '../../utils/useTheme';
import { makeHeaderOptions } from './headerOptions';

// Screens
import TabNavigator from '../BottomTabNavigator';
import TermsandCondition from '../../screens/TermsandCondition';
import HelpandSupport from '../../screens/HelpandSupport';
import PrivacyandPolicy from '../../screens/PrivacyandPolicy';
import AboutUs from '../../screens/AboutUs';
import Completeprofile from '../../screens/Completeprofile';
import ActiveOrder from '../../screens/ActiveOrder';
import PendingOrder from '../../screens/PendingOrder';
import CompleteOrder from '../../screens/CompleteOrder';
import AllOrder from '../../screens/AllOrder';
import Profile from '../../screens/Profile';
import IdCard from '../../screens/IdCard';
import EditProfile from '../../screens/EditProfile';
import OrderDetails from '../../screens/OrderDetails';
import SupportChat from '../../screens/supportChat';
import ServiceHome from '../../screens/ServiceHome';
import PendingService from '../../screens/Services/PendingService';
import OngoingService from '../../screens/Services/OngoingService';
import CompletedService from '../../screens/Services/CompletedService';
import HistoryService from '../../screens/Services/HistoryService';
import Wallet from '../../screens/Services/Wallet';
import Withdraw from '../../screens/Services/Wallet/Withdraw';
import Contact from '../../screens/Contact';
import Notifications from '../../screens/Notifications';

import MyProducts from '../../screens/MyProducts';
import MyServices from '../../screens/MyServices';
import AddEditProduct from '../../screens/MyCatalog/AddEditProduct';
import AddEditService from '../../screens/MyCatalog/AddEditService';
import ServiceBookingDetails from '../../screens/Services/ServiceBookingDetails';
import MyBanks from '../../screens/Services/MyBanks';

const Stack = createStackNavigator();

const StackNavigator = ({ navigation }) => {
    const { isDark, themeMode } = useTheme();

    // Shared navigator-level options (animation + base header style)
    const baseScreenOptions = {
        headerShown: false,
        headerStyle: {
            elevation: 0,
            backgroundColor: themeMode.background,
        },
        headerTintColor: themeMode.textPrimary,
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
    };

    // Shorthand: header(title) -> options object
    const header = (title) => makeHeaderOptions(title, navigation, themeMode);

    return (
        <Stack.Navigator
            initialRouteName='MainTabs'
            screenOptions={baseScreenOptions}
        >
            {/* ── Bottom Tab Root ── */}
            <Stack.Screen options={{ headerShown: false, title: '' }} name='MainTabs' component={TabNavigator} />

            {/* ── All Screens (Now using manual AppHeader) ── */}
            <Stack.Screen options={{ headerShown: false }} name='TermsandCondition' component={TermsandCondition} />
            <Stack.Screen options={{ headerShown: false }} name='SupportChat' component={SupportChat} />
            <Stack.Screen options={{ headerShown: false }} name='HelpandSupport' component={HelpandSupport} />
            <Stack.Screen options={{ headerShown: false }} name='PrivacyandPolicy' component={PrivacyandPolicy} />
            <Stack.Screen options={{ headerShown: false }} name='IdCard' component={IdCard} />
            <Stack.Screen options={{ headerShown: false }} name='AboutUs' component={AboutUs} />
            <Stack.Screen options={{ headerShown: false }} name='EditProfile' component={EditProfile} />

            <Stack.Screen options={{ headerShown: false }} name='ActiveOrder' component={ActiveOrder} />
            <Stack.Screen options={{ headerShown: false }} name='OrderDetails' component={OrderDetails} />
            <Stack.Screen options={{ headerShown: false }} name='PendingOrder' component={PendingOrder} />
            <Stack.Screen options={{ headerShown: false }} name='CompleteOrder' component={CompleteOrder} />
            <Stack.Screen options={{ headerShown: false }} name='AllOrder' component={AllOrder} />

            <Stack.Screen options={{ headerShown: false }} name='Profile' component={Profile} />
            <Stack.Screen options={{ headerShown: false }} name='ServiceHome' component={ServiceHome} />
            <Stack.Screen options={{ headerShown: false }} name='PendingService' component={PendingService} />
            <Stack.Screen options={{ headerShown: false }} name='OngoingService' component={OngoingService} />
            <Stack.Screen options={{ headerShown: false }} name='CompletedService' component={CompletedService} />
            <Stack.Screen options={{ headerShown: false }} name='HistoryService' component={HistoryService} />
            <Stack.Screen options={{ headerShown: false }} name='Wallet' component={Wallet} />
            <Stack.Screen options={{ headerShown: false }} name='Withdraw' component={Withdraw} />

            <Stack.Screen options={{ headerShown: false }} name='MyProducts' component={MyProducts} />
            <Stack.Screen options={{ headerShown: false }} name='MyServices' component={MyServices} />
            <Stack.Screen options={{ headerShown: false }} name='AddEditProduct' component={AddEditProduct} />
            <Stack.Screen options={{ headerShown: false }} name='AddEditService' component={AddEditService} />
            <Stack.Screen options={{ headerShown: false }} name='ServiceBookingDetails' component={ServiceBookingDetails} />
            <Stack.Screen options={{ headerShown: false }} name='MyBanks' component={MyBanks} />
            <Stack.Screen options={{ headerShown: false }} name='Contact' component={Contact} />
            <Stack.Screen options={{ headerShown: false }} name='Notifications' component={Notifications} />

        </Stack.Navigator>
    );
};

const mapStateToProps = (state) => ({
    user: state.homelyx_auth?.user,
    partnerProfile: state.homelyx_auth?.partnerProfile,
});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(StackNavigator);
