import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useRef, useEffect } from "react";
import Ionicons from "@react-native-vector-icons/ionicons";

type Message = {
    id: string;
    text: string;
    fromMe: boolean;
    time: string;
};

const CHAT_MESSAGES: Record<string, Message[]> = {
    "1": [
        { id: "1", text: "Hello!", fromMe: false, time: "10:01" },
        { id: "2", text: "Hey, how are you?", fromMe: true, time: "10:02" },
        { id: "3", text: "All good", fromMe: false, time: "10:03" },
        { id: "4", text: "Nice!", fromMe: true, time: "10:04" },
        { id: "5", text: "Sup", fromMe: false, time: "10:15" },
    ],
};

const CHAT_NAMES: Record<string, string> = {
    "1": "User1",
};

export default function ChatModalScreen() {
    const router = useRouter();
    const { chatId, newMessage } = useLocalSearchParams<{
        chatId: string;
        newMessage?: string;
    }>();

    const id = chatId || "1";
    const chatName = CHAT_NAMES[id] || `Chat #${id}`;

    const [messages, setMessages] = useState<Message[]>(() => {
        const base = [...(CHAT_MESSAGES[id] || [])];
        if (newMessage) {
            base.push({
                id: `n-${Date.now()}`,
                text: newMessage,
                fromMe: false,
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            });
        }
        return base;
    });

    const [input, setInput] = useState("");
    const listRef = useRef<FlatList>(null);

    useEffect(() => {
        setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }, [messages]);

    function sendMessage() {
        const text = input.trim();
        if (!text) return;
        const msg: Message = {
            id: `m-${Date.now()}`,
            text,
            fromMe: true,
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
        };
        setMessages((prev) => [...prev, msg]);
        setInput("");
    }

    return (
        <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    style={styles.backBtn}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {chatName.charAt(0)}
                        </Text>
                    </View>
                    <Text style={styles.headerTitle}>{chatName}</Text>
                </View>
            </View>

            <FlatList
                ref={listRef}
                data={messages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.messagesList}
                renderItem={({ item }) => (
                    <View
                        style={[
                            styles.bubble,
                            item.fromMe ? styles.bubbleMe : styles.bubbleOther,
                        ]}
                    >
                        <Text
                            style={[
                                styles.bubbleText,
                                item.fromMe && styles.bubbleTextMe,
                            ]}
                        >
                            {item.text}
                        </Text>
                        <Text
                            style={[
                                styles.time,
                                item.fromMe && styles.timeMe,
                            ]}
                        >
                            {item.time}
                        </Text>
                    </View>
                )}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                keyboardVerticalOffset={10}
            >
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        value={input}
                        onChangeText={setInput}
                        placeholder="Message..."
                        placeholderTextColor="#999"
                        onSubmitEditing={sendMessage}
                        returnKeyType="send"
                    />
                    <TouchableOpacity
                        style={styles.sendBtn}
                        onPress={sendMessage}
                    >
                        <Ionicons name="send" size={22} color="#fff" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#e8eef5",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#6e0e36",
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    backBtn: {
        padding: 4,
        marginRight: 8,
    },
    headerInfo: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#91345b",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },
    avatarText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
    },
    headerTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    messagesList: {
        padding: 12,
        paddingBottom: 20,
    },
    bubble: {
        maxWidth: "75%",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 16,
        marginBottom: 8,
    },
    bubbleMe: {
        alignSelf: "flex-end",
        backgroundColor: "#6e0e36",
        borderBottomRightRadius: 4,
    },
    bubbleOther: {
        alignSelf: "flex-start",
        backgroundColor: "#fff",
        borderBottomLeftRadius: 4,
    },
    bubbleText: {
        fontSize: 16,
        color: "#222",
    },
    bubbleTextMe: {
        color: "#fff",
    },
    time: {
        fontSize: 11,
        color: "#888",
        alignSelf: "flex-end",
        marginTop: 2,
    },
    timeMe: {
        color: "rgba(255,255,255,0.7)",
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        padding: 8,
        backgroundColor: "#fff",
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#ccc",
    },
    input: {
        flex: 1,
        backgroundColor: "#f0f0f0",
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 16,
        marginRight: 8,
    },
    sendBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#6e0e36",
        justifyContent: "center",
        alignItems: "center",
    },
});