import { View, ActivityIndicator } from "react-native"
import { Slot, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect, useState } from "react";
import { getPin } from "@/lib/storage";

const InitialLayout = ()=>{
    const { token, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();
    
    const [pin, setPin] = useState<string | null | undefined>(undefined);

    useEffect(() => {
        if (isLoading) return;

        const loadPin = async () => {
            const storedPin = await getPin();
            setPin(storedPin);
        };

        loadPin();
    }, [isLoading]);

    useEffect(()=>{
        if (isLoading || pin === undefined) return;

        const inAuthGroup = segments[0] === "auth";
        const inPinScreen = segments[0] === "pin";
        const inTabsGroup = segments[0] === "tabs";

        if (!token && !inAuthGroup) {
            router.replace("/auth/login");
        }
        if (token && !pin && !inPinScreen) {
            router.replace("/pin");
            return;
        }
        if (token && pin && !inPinScreen && !inTabsGroup) {
            router.replace("/pin");
            return;
        } else if(token && inAuthGroup){
            router.replace("/pin");
        }
    }, [token, pin, isLoading, segments]);
        if (isLoading || pin === undefined) {
            return (
                <View style={{
                    flex:1,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <ActivityIndicator size={"large"} color="#6e0e36" />
                </View>
            )
        }
       return <Slot/>;
}


const RootLayout = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AuthProvider>
                    <InitialLayout/>
                </AuthProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    )
}

export default RootLayout;