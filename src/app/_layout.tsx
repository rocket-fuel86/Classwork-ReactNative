import { Stack } from "expo-router";
// import { View, Text } from "react-native"
// import { SafeAreaView } from "react-native-safe-area-context";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
      // <SafeAreaView>
      //   <Text>Welcome to React Native</Text>
      // </SafeAreaView>
      <SafeAreaProvider>
        <Stack>
          <Stack.Screen name="tabs" options={{headerShown: false}}/>
        </Stack>
      </SafeAreaProvider>
  )
}