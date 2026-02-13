import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { I18nManager } from 'react-native';

// Screens
import { HomeScreen } from './src/screens/Home/HomeScreen';
import { ProductsScreen } from './src/screens/Products/ProductsScreen';
import { CartScreen } from './src/screens/Cart/CartScreen';
import { ProfileScreen } from './src/screens/Profile/ProfileScreen';

// Import theme
import { COLORS } from './src/config/theme';

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(() => {
    // Force RTL layout
    I18nManager.forceRTL(true);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: true,
            headerStyle: {
              backgroundColor: COLORS.primary,
              borderBottomWidth: 1,
              borderBottomColor: COLORS.divider,
            },
            headerTintColor: COLORS.textPrimary,
            headerTitleStyle: {
              fontFamily: 'Cairo',
              fontWeight: 'bold',
            },
            tabBarStyle: {
              backgroundColor: COLORS.surface1,
              borderTopWidth: 1,
              borderTopColor: COLORS.divider,
              paddingBottom: 8,
              paddingTop: 8,
              height: 60,
            },
            tabBarActiveTintColor: COLORS.accent,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarLabelStyle: {
              fontFamily: 'Cairo',
              fontSize: 12,
            },
          }}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeScreen}
            options={{
              title: 'الرئيسية',
              tabBarLabel: 'الرئيسية',
            }}
          />
          <Tab.Screen 
            name="Products" 
            component={ProductsScreen}
            options={{
              title: 'الأجهزة',
              tabBarLabel: 'الأجهزة',
            }}
          />
          <Tab.Screen 
            name="Cart" 
            component={CartScreen}
            options={{
              title: 'السلة',
              tabBarLabel: 'السلة',
            }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen}
            options={{
              title: 'حسابي',
              tabBarLabel: 'حسابي',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
