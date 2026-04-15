import React from 'react';
import { useAppContext } from '../context/AppContext';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';

export function RootNavigator() {
  const { isAuthenticated } = useAppContext();
  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
}
