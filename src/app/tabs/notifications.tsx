import {
    View,
    Text,
    Button,
    Platform,
    Alert,
    StyleSheet,
    TouchableOpacity,
    FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldShowBanner: true,
        shouldSetBadge: false,
        shouldShowList: true,
    }),
});

type ChatItem = {
    id: string;
    name: string;
    lastMessage: string;
    time: string;
};

const INITIAL_CHATS: ChatItem[] = [
    {
        id: "1",
        name: "User1",
        lastMessage: "Sup",
        time: "10:15",
    },
];

const RANDOM_MESSAGES = [
    "Hello!",
    "Are you online?",
    "Look what i found",
    "When we will meet?",
    "Ok, deal",
    "Message me when you`ll be free",
    "Good idea!",
    "Waiting for response",
];

export default function NotificationScreen() {
    const router = useRouter();
    const [chats, setChats] = useState<ChatItem[]>(INITIAL_CHATS);
    const [isSimulating, setIsSimulating] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        registerForAndroidNotifications();
        setupCategories();
        requestPermissions();

        const responseSub =
            Notifications.addNotificationResponseReceivedListener(
                async (response) => {
                    const actionId = response.actionIdentifier;
                    const data = response.notification.request.content.data as {
                        chatId?: string;
                        message?: string;
                    };
                    const chatId = data?.chatId || "1";
                    const message = data?.message;
                    const notificationId =
                        response.notification.request.identifier;

                    if (actionId === "REPLY_ACTION") {
                        const userText = (response as any).userText;
                        console.log(`Reply to chat#${chatId}: `, userText);
                    } else if (actionId === "MARK_READ_ACTION") {
                        console.log(
                            `Message in chat#${chatId} marked as read`
                        );
                        await Notifications.dismissAllNotificationsAsync();
                    } else {
                        router.push({
                            pathname: '/chat_modal',
                            params: {
                                chatId,
                                ...(message ? { newMessage: message } : {}),
                            },
                        });
                    }

                    await Notifications.dismissNotificationAsync(
                        notificationId
                    );
                }
            );

        return () => {
            responseSub.remove();
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    async function setupCategories() {
        await Notifications.setNotificationCategoryAsync("chat_reply", [
            {
                identifier: "REPLY_ACTION",
                buttonTitle: "Reply",
                textInput: {
                    submitButtonTitle: "Reply",
                    placeholder: "Type message...",
                },
                options: {
                    opensAppToForeground: false,
                },
            },
            {
                identifier: "MARK_READ_ACTION",
                buttonTitle: "Mark as read",
                options: {
                    opensAppToForeground: false,
                    isDestructive: true,
                },
            },
        ]);
    }

    async function registerForAndroidNotifications() {
        if (Platform.OS === "android") {
            await Notifications.setNotificationChannelAsync("default", {
                name: "NotifyScreen",
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: "#6e0e36",
            });
            await Notifications.setNotificationChannelAsync("promo", {
                name: "Promo",
                importance: Notifications.AndroidImportance.DEFAULT,
            });
            await Notifications.setNotificationChannelAsync("chat", {
                name: "Chat messages",
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: "#6e0e36",
            });
        }
    }

    async function requestPermissions() {
        const { status: existingStatus } =
            await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== "granted") {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        if (finalStatus !== "granted") {
            Alert.alert(
                "Error",
                "Please go to settings and turn on notification permission"
            );
        }
    }

    async function sendNotify(notifyType: number) {
        switch (notifyType) {
            case 1:
                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: "You clicked button",
                        body: "This default notify.",
                        sound: "default",
                    },
                    trigger: {
                        seconds: 2,
                        channelId: "default",
                    } as any,
                });
                break;

            case 2:
                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: "WOW! BLack friday. 100%",
                        body: "This ads notify.",
                        sound: "default",
                    },
                    trigger: {
                        seconds: 2,
                        channelId: "promo",
                    } as any,
                });
                break;
            case 3:
                await sendChatNotification("Sup");
                break;
        }
    }

    async function sendChatNotification(message?: string) {
        const text =
            message ||
            RANDOM_MESSAGES[Math.floor(Math.random() * RANDOM_MESSAGES.length)];
        const chatId = "1";
        const chatName = "User1";

        await Notifications.scheduleNotificationAsync({
            content: {
                title: chatName,
                body: text,
                categoryIdentifier: "chat_reply",
                data: { chatId, message: text },
                sound: "default",
            },
            trigger: null,
        });

        setChats((prev) =>
            prev.map((c) =>
                c.id === chatId
                    ? {
                          ...c,
                          lastMessage: text,
                          time: new Date().toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                          }),
                      }
                    : c
            )
        );
    }

    function startRandomSimulation() {
        if (isSimulating) {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            setIsSimulating(false);
            return;
        }
        setIsSimulating(true);
        scheduleNextRandom();
    }

    function scheduleNextRandom() {
        // Random delay 4–12 seconds
        const delay = 4000 + Math.floor(Math.random() * 8000);
        timeoutRef.current = setTimeout(async () => {
            await sendChatNotification();
            scheduleNextRandom();
        }, delay);
    }

    function openChat(chatId: string) {
        router.push({
            pathname: "/chat_modal",
            params: { chatId },
        });
    }

    return (
        <SafeAreaView style={styles.container} edges={["bottom"]}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Месенджер (імітація)</Text>
                <Text style={styles.hint}>
                    Натисни на чат — відкриється модальне вікно. Або увімкни
                    випадкові повідомлення і натисни на сповіщення.
                </Text>

                <FlatList
                    data={chats}
                    keyExtractor={(item) => item.id}
                    style={styles.chatList}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.chatRow}
                            onPress={() => openChat(item.id)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>
                                    {item.name.charAt(0)}
                                </Text>
                            </View>
                            <View style={styles.chatInfo}>
                                <View style={styles.chatTop}>
                                    <Text style={styles.chatName}>
                                        {item.name}
                                    </Text>
                                    <Text style={styles.chatTime}>
                                        {item.time}
                                    </Text>
                                </View>
                                <Text
                                    style={styles.chatLast}
                                    numberOfLines={1}
                                >
                                    {item.lastMessage}
                                </Text>
                            </View>
                            <Ionicons
                                name="chevron-forward"
                                size={20}
                                color="#999"
                            />
                        </TouchableOpacity>
                    )}
                />

                <TouchableOpacity
                    style={[
                        styles.simBtn,
                        isSimulating && styles.simBtnActive,
                    ]}
                    onPress={startRandomSimulation}
                >
                    <Text style={styles.simBtnText}>
                        {isSimulating
                            ? "Stop random notifications"
                            : "Start random notifications"}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Тестові сповіщення</Text>
                <View style={styles.btnGroup}>
                    <Button
                        title="Send notify"
                        onPress={() => sendNotify(1)}
                        color="#6e0e36"
                    />
                    <View style={{ height: 8 }} />
                    <Button
                        title="Send ads notify"
                        onPress={() => sendNotify(2)}
                        color="#6e0e36"
                    />
                    <View style={{ height: 8 }} />
                    <Button
                        title="Send chat message notify"
                        onPress={() => sendNotify(3)}
                        color="#6e0e36"
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#333",
        marginBottom: 8,
    },
    hint: {
        fontSize: 13,
        color: "#666",
        marginBottom: 12,
        lineHeight: 18,
    },
    chatList: {
        marginBottom: 12,
    },
    chatRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#6e0e36",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    avatarText: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "700",
    },
    chatInfo: {
        flex: 1,
    },
    chatTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 2,
    },
    chatName: {
        fontSize: 16,
        fontWeight: "600",
        color: "#222",
    },
    chatTime: {
        fontSize: 12,
        color: "#999",
    },
    chatLast: {
        fontSize: 14,
        color: "#666",
    },
    simBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#6e0e36",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        gap: 8,
    },
    simBtnActive: {
        backgroundColor: "#c0392b",
    },
    simBtnText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
    divider: {
        height: 1,
        backgroundColor: "#ddd",
        marginHorizontal: 16,
    },
    btnGroup: {
        marginTop: 4,
    },
});