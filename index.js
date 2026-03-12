/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // 1. Thêm dòng này
import React from 'react'; // 2. Thêm dòng này

// 3. Tạo một component mới để bọc App với SafeAreaProvider
const Root = () => (
  <SafeAreaProvider>
    <App />
  </SafeAreaProvider>
);

AppRegistry.registerComponent(appName, () => Root); // 4. Thay App bằng Root ở đây