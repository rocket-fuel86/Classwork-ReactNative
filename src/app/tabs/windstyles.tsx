import {
    View,
    Text,
} from "react-native"

import '@/global.css'

import { SafeAreaView } from "react-native-safe-area-context"

const TailwindScreen = () => {
    return (
        <SafeAreaView className="flex-1">
            <View className="animate-spin flex-1 items-center justify-center">
                <Text className="text-xl font-bold text-blue-500">
                    Welcome to Nativewind!
                </Text>
            </View>
        </SafeAreaView>
    )
}

export default TailwindScreen