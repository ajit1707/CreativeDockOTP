/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { RootStackParamList } from './src/navigation/types';
import OtpScreen from './src/screens/otpScreen/OTPScreen';
import SuccessScreen from './src/screens/successScreen/SuccessScreen';


const Stack = createStackNavigator<RootStackParamList>();

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Otp" component={OtpScreen} />
          <Stack.Screen name="Success" component={SuccessScreen} />
        </Stack.Navigator>

      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

export default App;
