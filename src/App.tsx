// // File: src/App.tsx
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { FirebaseAuthTypes } from '@react-native-firebase/auth';
// import { onAuthStateChanged, User } from "firebase/auth"
import auth from '@react-native-firebase/auth';

import AuthProvider from './contexts/AuthContext';

import AppNavigator from './navigation/AppNavigator';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FirebaseAuthTypes, onAuthStateChanged } from '@react-native-firebase/auth';

const AuthStack = createNativeStackNavigator();

// 🔐 Stack dành cho Login/Register
function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  // const [user, setUser] = useState<User | null>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  // function onAuthStateChanged(user: FirebaseAuthTypes.User | null) {
  //   setUser(user);
  //   if (initializing) setInitializing(false);
  // }

  useEffect(() => {
    // console.log("Auth state changed", auth); 
    // const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    // return subscriber;
    // const unsubscribe = onAuthStateChanged(auth, (currentUser: FirebaseAuthTypes.User | null): NextOrObserver<FirebaseAuthTypes.User | null> => {
    
    const unsubscribe = auth().onAuthStateChanged(currentUser => {
      console.log('User: ', currentUser);
      if (currentUser) {
        setUser(currentUser)
        if (initializing) setInitializing(false);
        console.log("User signed in:", currentUser)
      } else {
        setUser(null)
        console.log("User signed out")
      }
    });

    // unsubscribe when component unmounts
    return () => unsubscribe()
  // }, [onAuthStateChanged]);
  }, [initializing]);

  if (initializing) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider.Provider>
        <NavigationContainer>
          {user ? <AppNavigator /> : <AuthNavigator />}
        </NavigationContainer>
      </AuthProvider.Provider>
    </SafeAreaProvider>
  );
}
