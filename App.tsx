import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { generateQRCode } from './qrcodeApi';
// 1. 引入刚才创建的登记页面组件
import RegistrationScreen from './screen/RegistrationScreen';

function App() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  return (
    <SafeAreaProvider>
      {/* 设置状态栏颜色，适配暗黑模式 */}
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container,
      {
        // 使用安全区域插值，确保内容不会被刘海屏或底栏遮挡
        paddingTop: safeAreaInsets.top,
        paddingBottom: safeAreaInsets.bottom,
      }
    ]}>
      {/* 2. 渲染保单登记页面 */}
      <RegistrationScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default App;