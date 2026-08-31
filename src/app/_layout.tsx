import { View, ActivityIndicator } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";

function InitialLayout() {
    const { token, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === "auth";

        if (!token) {
            if (!inAuthGroup) {
                router.replace("/auth/login");
            }
            return;
        }

        // Авторизован — если не на PIN и не в tabs / modal routes,
        // PIN-экран сам решит, создавать его или вводить.
        const allowed = ["tabs", "pin", "chat_modal", "product_modal", "auth"];
        if (!allowed.includes(segments[0] as string)) {
            router.replace("/pin");
        }

    }, [token, isLoading, segments]);

    if (isLoading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <ActivityIndicator
                    size="large"
                    color="#6e0e36"
                />
            </View>
        );
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="pin" />
            <Stack.Screen name="auth" />
            <Stack.Screen name="tabs" />
            <Stack.Screen
                name="product_modal"
                options={{ presentation: "modal", headerShown: false }}
            />
            <Stack.Screen
                name="chat_modal"
                options={{ presentation: "modal", headerShown: false }}
            />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AuthProvider>
                    <InitialLayout />
                </AuthProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}