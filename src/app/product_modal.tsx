import { 
    View, 
    Text, 
    Button
} from "react-native"

import "../global.css"

import { SafeAreaView } from "react-native-safe-area-context"

import { useRouter, useLocalSearchParams } from "expo-router"

export default function ProductDetailScreen() {
    const router = useRouter()

    const { id, title, descripiton, price, imageUrl } = useLocalSearchParams<{ id: string, title: string, descripiton: string, price: string, imageUrl: string }>()

    return (
        <SafeAreaView>
            <View>
                <Text>{id}</Text>
                <Text>{title}</Text>
                <Text>{descripiton}</Text>
                <Text>{price}</Text>
                <Text>{imageUrl}</Text>
            </View>
            <Button 
                color='#803da7'
                title='Back'
                onPress={() => {
                    router.back()
                }}
            />
        </SafeAreaView>
    )
}