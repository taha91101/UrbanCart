/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import React, { useCallback, useState } from 'react';
import {
  SafeAreaProvider
} from 'react-native-safe-area-context';
import StackNavigation from './src/Navigation/StackNavigation';
import { AppDataProvider } from './src/Context/AppData';
import { ThemeProvider } from './src/Context/ThemeContext';
import SplashScreen from './src/Screens/SplashScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <AppDataProvider>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        {showSplash ? <SplashScreen onFinish={handleSplashFinish} /> : <AppContent />}
      </SafeAreaProvider>
    </AppDataProvider>
  );
}

function AppContent() {
  return (
    <ThemeProvider>
      <View style={styles.container}>
        <StackNavigation />
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
