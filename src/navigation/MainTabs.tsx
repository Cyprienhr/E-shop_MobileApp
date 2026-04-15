import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { MainTabParamList } from './types';
import { HomeScreen } from '../screens/app/HomeScreen';
import { FavoritesScreen } from '../screens/app/FavoritesScreen';
import { ProfileScreen } from '../screens/app/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

function getTabIcon(routeName: keyof MainTabParamList, focused: boolean) {
  const color = focused ? '#5651B4' : '#9A9A9A';
  if (routeName === 'Home') {
    return <Ionicons name="home" size={22} color={color} />;
  }
  if (routeName === 'Favorites') {
    return <Ionicons name="bookmark-outline" size={22} color={color} />;
  }
  return <Ionicons name="person" size={22} color={color} />;
}

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 70,
          backgroundColor: '#F4F4F4',
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarIcon: ({ focused }) => getTabIcon(route.name, focused),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
