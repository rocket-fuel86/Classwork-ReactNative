import Container from "@/components/ui/container"
import { useState, useEffect } from "react"

import { useRouter } from "expo-router"

import { View, 
    Text, 
    StyleSheet, 
    Dimensions, 
    useWindowDimensions,
    TouchableOpacity,
    ScrollView,
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"
import { Image } from "expo-image"

interface Size {
    width: number,
    height: number,
}

interface Product {
    id: number,
    title: string,
    description: string,
    imageUrl: string,
    price: number
}

export default function DimensionScreen() {
    const products: Product[] = [
        {
            id: 1,
            title: 'Product 1',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore ex maiores fugiat sequi aliquid nulla totam sint necessitatibus delectus odio iure amet aspernatur quod earum, perferendis eligendi officiis voluptatem natus.',
            imageUrl: 'https://image.made-in-china.com/365f3j00wGPKVhagYQkC/-X19-6-5-IPS-4GB-64GB-4G-.webp',
            price: 1200.00
        },
        {
            id: 2,
            title: 'Product 2',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore ex maiores fugiat sequi aliquid nulla totam sint necessitatibus delectus odio iure amet aspernatur quod earum, perferendis eligendi officiis voluptatem natus.',
            imageUrl: 'https://m.media-amazon.com/images/I/510uTHyDqGL._AC_UF1000,1000_QL80_.jpg',
            price: 1200.00
        },
        {
            id: 3,
            title: 'Product 3',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore ex maiores fugiat sequi aliquid nulla totam sint necessitatibus delectus odio iure amet aspernatur quod earum, perferendis eligendi officiis voluptatem natus.',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsesZ5k7Zr2cD4FBY9DNU8i4avfwRcpEKeNzHGr00SgjD-sxQnO17uJq4&s=10',
            price: 1200.00
        },
        {
            id: 4,
            title: 'Product 4',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore ex maiores fugiat sequi aliquid nulla totam sint necessitatibus delectus odio iure amet aspernatur quod earum, perferendis eligendi officiis voluptatem natus.',
            imageUrl: 'https://m.media-amazon.com/images/I/610ub5kytVL.jpg',
            price: 1200.00
        }
    ]

    const router = useRouter()

    const [windowsSize, setWindowSize] = useState<Size>(Dimensions.get('window'))
    const [screenSize, setScreenSize] = useState<Size>(Dimensions.get('screen'))

    const dimensions = useWindowDimensions()

    const isWide = dimensions.width > dimensions.height

    const styles = StyleSheet.create({
        // card: {
        //     backgroundColor: '#438a43',
        //     width: isWide ? 50 : 150,
        //     height: isWide ? 50 : 150,
        //     margin: 10,
        //     justifyContent: 'center',
        //     alignItems: 'center',
        //     borderRadius: 10,
        // },
        // cardText: {
        //     color: 'white',
        //     fontSize: isWide ? 24 : 60
        // },
        card: {
            borderWidth: 3,
            borderColor: 'grey',
            borderRadius: 12, 
            alignItems: 'center',
            padding: 10,
        },
        cardText: {
            fontSize: 20,
            textTransform: 'uppercase',
        },
        cardImageBox: {
            width: '90%',
            height: 150,
        },
        cardImage: {
            width: '100%', 
            height: '100%',
        },
        cardDescription: {
            fontSize: 16,
        },
        cardPrice: {
            color: 'darkgreen',
            fontSize: 20,
            fontWeight: 'bold',
        },
        buttonBase: {
            padding: 10,
            borderRadius: 8,
            backgroundColor: '#a03064',
            marginVertical: 5
        },
        buttonText: {
            textAlign: 'center',
            fontSize: 16,
            color: 'white',
            textTransform: "uppercase",
            fontWeight: 'bold'
        },
    })

    useEffect(() => {
        const onChange = ( {window, screen}: {
            window: Size, screen: Size
        } ) => {
            setWindowSize(window)
            setScreenSize(screen)
        }

        const screenSub = Dimensions.addEventListener('change', onChange)

        return () => {
            screenSub.remove()
        }
    }, [])

    const cards = [ 'A', 'B', 'C', 'D' ]

    return (
        <ScrollView>
            <SafeAreaView>
                {/* <Text>width: {windowsSize.width}{`\nheight: ${windowsSize.height}`}</Text>
                <Text>width: {screenSize.width}{`\nheight: ${screenSize.height}`}</Text> */}
                <Container>
                    <Text>width: {dimensions.width}{`\nheight: ${dimensions.height}`}</Text>
                </Container>
                {/* <Container style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: isWide ? 'flex-start' : 'center'
                }}>
                    {cards.map(( item, index ) => (
                        <View key={index} style={styles.card}>
                            <Text style={styles.cardText}>{item}</Text>
                        </View>
                    ))}
                </Container> */}
                <Container style={{
                    gap: 10,
                }}>
                    {products.map(( item, index ) => (
                        <View key={index} style={styles.card}>
                            <View style={styles.cardImageBox}>
                                <Image 
                                    style={styles.cardImage}
                                    source={{uri: item.imageUrl}}
                                    contentFit="contain"
                                />
                            </View>
                            <Text style={styles.cardText}>
                                {item.title}
                            </Text>
                            <Text style={styles.cardDescription}>
                                {item.description}
                            </Text>
                            <Text style={styles.cardPrice}>
                                ${item.price}
                            </Text>
                            <TouchableOpacity style={[styles.buttonBase, {alignSelf: 'flex-end'}]}>
                                <Text style={styles.buttonText} onPress={() => {
                                    router.push({
                                        pathname: '/product_modal',
                                        params: {
                                            id: item.id.toString(),
                                            title: item.title,
                                            description: item.description,
                                            price: item.price.toString(),
                                            imageUrl: item.imageUrl,
                                        }
                                    })
                                }}>
                                    View product
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </Container>
                <Container>
                    <TouchableOpacity
                        style={styles.buttonBase}
                        onPress={() => {
                            router.push('/tabs')
                        }}
                    >
                        <Text style={styles.buttonText}>Main screen</Text>
                    </TouchableOpacity>
                </Container>
            </SafeAreaView>
        </ScrollView>
    )
}