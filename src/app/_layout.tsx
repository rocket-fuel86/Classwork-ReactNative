import { View, ActivityIndicator } from "react-native";
import { Slot, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";

const InitialLayout = () => {
    const { token, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === "auth";
        const inPinScreen = segments[0] === "pin";

        if (!token) {
            if (!inAuthGroup) {
                router.replace("/auth/login");
            }
            return;
        }

        // Авторизован — если не на PIN и не в tabs,
        // PIN-экран сам решит, создавать его или вводить.
        if (!inPinScreen && segments[0] !== "tabs") {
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

    return <Slot />;
};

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