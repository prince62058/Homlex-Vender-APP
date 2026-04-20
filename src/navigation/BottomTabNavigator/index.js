import { StyleSheet, Text, View, Image, TouchableOpacity, StatusBar, ImageBackground, TextInput, Dimensions, useColorScheme } from 'react-native'
const { height, width } = Dimensions.get("window")
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { icons, COLORS, images, FONTS, Theme } from '../../constants';
import Home from '../../screens/home';
import ServiceHome from '../../screens/ServiceHome';
import Wallet from '../../screens/Services/Wallet';
import Privacy from '../../screens/Privacy';
import Profile from '../../screens/Profile';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

const Tab = createBottomTabNavigator();

const TabNavigator = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const themeMode = isDark ? Theme.dark : Theme.light;

  const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile);
  const vendorType = partnerProfile?.vendorType; // ECOMMERCE | SERVICE | NULL

  const showEcommerce = !vendorType || vendorType === 'ECOMMERCE' || vendorType === 'NULL';
  const showService = !vendorType || vendorType === 'SERVICE' || vendorType === 'NULL';

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: true,
        lazy: true,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: {
          fontFamily: FONTS.semiBold,
          fontSize: 10,
          marginBottom: 10,
          marginTop: -5,
        },
        tabBarStyle: {
          height: 68,
          marginHorizontal: 16,
          marginBottom: 10 + (insets.bottom > 0 ? insets.bottom / 2 : 5),
          borderRadius: 20,
          backgroundColor: themeMode.background,
          elevation: 0,
          shadowOpacity: 0,
          position: 'absolute',
          borderWidth: 1,
          borderColor: themeMode.border,
          borderTopWidth: 1,
        },
      }}
    >
      {showEcommerce && (
        <Tab.Screen
          options={{
            headerShown: false,
            tabBarLabel: 'Vendor',
            tabBarIcon: ({ color, focused }) => (
              <View style={{ alignItems: 'center', height: 35, justifyContent: 'center', marginTop: 12 }}>
                <Ionicons name={focused ? "storefront" : "storefront-outline"} color={color} size={22} />
              </View>
            )
          }} name='ProductHome' component={Home} />
      )}

      {showService && (
        <Tab.Screen
          options={{
            headerShown: false,
            tabBarLabel: 'Services',
            tabBarIcon: ({ color, focused }) => (
              <View style={{ alignItems: 'center', height: 35, justifyContent: 'center', marginTop: 12 }}>
                <Ionicons name={focused ? "construct" : "construct-outline"} color={color} size={24} />
              </View>
            )
          }} name='ServiceHome' component={ServiceHome} />
      )}

      <Tab.Screen
        options={{
          headerShown: false,
          tabBarLabel: 'Wallet',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', height: 35, justifyContent: 'center', marginTop: 12 }}>
              <Ionicons name={focused ? "wallet" : "wallet-outline"} color={color} size={24} />
            </View>
          )
        }} name='Wallet' component={Wallet} />

      <Tab.Screen
        options={{
          headerShown: false,
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', height: 35, justifyContent: 'center', marginTop: 12 }}>
              <Ionicons name={focused ? "person" : "person-outline"} color={color} size={22} />
            </View>
          )
        }} name='Profile' component={Profile} />

    </Tab.Navigator >
  )
}
export default TabNavigator
