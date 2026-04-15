import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { configureGoogleAuth } from './src/services/googleAuth';
import { AppProvider } from './src/context/AppContext';

function App() {
  React.useEffect(() => {
    configureGoogleAuth();
  }, []);

  return (
    <AppProvider>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#F4F4F4" />
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </AppProvider>
  );
}

export default App;
