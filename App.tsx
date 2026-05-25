import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RootStackParamList } from './src/navigation/types';
import { RerenderDemoScreen } from './src/features/rerender-demo/RerenderDemoScreen';
import { ContextDemoScreen } from './src/features/rerender-demo/ContextDemoScreen';
import { ZustandDemoScreen } from './src/features/rerender-demo/ZustandDemoScreen';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="RerenderDemo"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="RerenderDemo" component={RerenderDemoScreen} />
          <Stack.Screen name="ContextDemo" component={ContextDemoScreen} />
          <Stack.Screen name="ZustandDemo" component={ZustandDemoScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
