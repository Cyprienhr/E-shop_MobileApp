import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AppStackParamList } from './types';
import { MainTabs } from './MainTabs';
import { ProductDetailsScreen } from '../screens/app/ProductDetailsScreen';
import { SettingsScreen } from '../screens/app/SettingsScreen';
import { CreateListingScreen } from '../screens/app/CreateListingScreen';
import { MyListingsScreen } from '../screens/app/MyListingsScreen';

const Stack = createStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#F4F4F4' },
      }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="CreateListing" component={CreateListingScreen} />
      <Stack.Screen name="MyListings" component={MyListingsScreen} />
    </Stack.Navigator>
  );
}
