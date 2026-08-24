import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from "react-native";

import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

import { getPin, savePin } from "@/lib/storage";

export default function PinScreen() {
    const router = useRouter();

    const [pin, setPin] = useState("");
    const [savedPin, setSavedPin] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            const storedPin = await getPin();

            setSavedPin(storedPin);
            setLoading(false);
        };

        load();
    }, []);

    const handlePin = async () => {
        if (pin.length !== 4) {
            Alert.alert("Error", "PIN must consist of 4 digits");
            return;
        }

        // PIN ещё не существует → создаём
        if (!savedPin) {
            await savePin(pin);

            router.replace("/tabs");
            return;
        }

        // PIN существует → проверяем
        if (pin === savedPin) {
            router.replace("/tabs");
        } else {
            setPin("");

            Alert.alert(
                "Error",
                "Invalid PIN"
            );
        }
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <Text>Loading...</Text>
            </View>
        );
    }

    const isCreating = !savedPin;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {isCreating ? "Create PIN" : "Enter PIN"}
            </Text>

            <Text style={styles.subtitle}>
                {isCreating
                    ? "PIN will secure access to app"
                    : "Enter PIN to continue"}
            </Text>

            <TextInput
                style={styles.input}
                value={pin}
                onChangeText={(value) => {
                    if (/^\d*$/.test(value) && value.length <= 4) {
                        setPin(value);
                    }
                }}
                keyboardType="number-pad"
                secureTextEntry
                maxLength={4}
                placeholder="••••"
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handlePin}
            >
                <Text style={styles.buttonText}>
                    {isCreating ? "Save PIN" : "Unlock"}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: 25,
    },

    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 15,
        fontSize: 24,
        textAlign: "center",
        letterSpacing: 10,
        marginBottom: 15,
    },

    button: {
        backgroundColor: "#6e0e36",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
});