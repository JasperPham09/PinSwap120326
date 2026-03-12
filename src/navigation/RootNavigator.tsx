import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import Auth from '../contexts/AuthContext';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';

const RootNavigator = () => {
  const { isAuthenticated, isLoading, isFirebaseReady } = Auth.useContext()

  console.log("🧭 RootNavigator", {
    isAuthenticated,
    isLoading,
    isFirebaseReady,
  })

  if (!isFirebaseReady || isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4C7744" />
      </View>
    )
  }

  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />
};

export default RootNavigator;
