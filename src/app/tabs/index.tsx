import { 
    StyleSheet, 
    View, 
    Text, 
    Button, 
    Alert, 
    ToastAndroid,
    TouchableOpacity,
    Pressable,
    FlatList,
    ScrollView,
    TextInput,
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context";

import { useState } from "react";
import Container from "@/components/ui/container";

interface Item {
    id: string,
    title: string,
}

export default function HomeScreen() {
    const data: Item[] = [
        {id: '1', title: 'item 1'},
        {id: '2', title: 'item 2'},
        {id: '3', title: 'item 3'},
        {id: '4', title: 'item 4'},
        {id: '5', title: 'item 5'},
        {id: '6', title: 'item 6'},
        {id: '7', title: 'item 7'},
    ]

    const [interval, setInterv] = useState(0);
    const [text, setText] = useState('');

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>
                    <Text style={styles.welcomeText}>Welcome to React Native</Text>
                    <Container>
                        <Text style={styles.headerText}>Buttons</Text>
                        <Button
                            color="#722b48"
                            title="Button (Android)"
                            onPress={() => Alert.alert('Warning!', 'You tapped this button.', [
                                {
                                    text: 'Ok',
                                    onPress: () => ToastAndroid.showWithGravityAndOffset('You selected: Ok', ToastAndroid.LONG, ToastAndroid.BOTTOM, 1, 2),
                                    style: 'default'
                                },
                                {
                                    text: 'Cancel',
                                    onPress: () => ToastAndroid.show('You selected: Cancel', ToastAndroid.LONG),
                                    style: 'cancel'
                                }
                            ])}
                            />
                        <TouchableOpacity
                                style={styles.touchable}
                                touchSoundDisabled={true}
                                onPress={
                                    () => console.log("Touchable pressed")
                                }
                                onLongPress={
                                    () => setInterv(
                                        setInterval(() => console.log('Button is still being pressed'), 1000)
                                    )
                                }
                                onPressOut={
                                    () => interval !== 0 ? clearInterval(interval) : console.log()
                                }
                            >
                            <Text style={styles.touchableText}>Touchable</Text>
                            {/* <Button
                                title='Button in button'
                                color='#ad8a18'
                                onPress={
                                    () => console.log('Button in button')
                                }
                            /> */}
                        </TouchableOpacity>
                        <Pressable
                            onPress={
                                () => console.log('Pressable was pressed')
                            }
                            style={
                                ({pressed}) => [
                                    styles.pressableBase,
                                    pressed ? styles.pressablePressed : styles.pressableDefault
                                ]
                            }
                            >
                            <Text style={styles.touchableText}>Pressable</Text>
                        </Pressable>
                    </Container>
                    <Container>
                        <Text style={styles.headerText}>Inputs</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='Type something'
                            onChangeText={setText}
                            value={text}
                            placeholderTextColor='#999'
                        />
                        <Text style={{
                            color: 'gray',
                            fontSize: 16,
                        }}>&gt; {text}</Text>
                    </Container>
                    <View style={styles.flexContainer}>
                        <Text style={styles.headerText}>Flex</Text>
                        {Array.from({length: 48}, (_, i) => i).map((v, i) => (
                            <View key={i} style={styles.card}>
                                <Text style={{
                                    color: 'white',
                                    fontSize: 12,
                                    fontWeight: 'bold',
                                    letterSpacing: 3,
                                }}>{i}# card</Text>
                            </View>
                        ))}
                        <View style={styles.card}>
                            <View style={{
                                paddingVertical: 5,
                                backgroundColor: '#26395c',
                                width: '100%',
                                height: '50%',
                                borderTopLeftRadius: 6,
                                borderTopRightRadius: 6,
                            }}></View>
                        </View>
                    </View>
            
                    <Container>
                        <Text style={styles.headerText}>FlatLists</Text>
                        <FlatList
                            data={data}
                            keyExtractor={item => item.id}
                            scrollEnabled={false}
                            renderItem={({item}) => (
                                <View style={styles.listItem}>
                                    <Text style={styles.listItemText}>
                                        {item.title}
                                    </Text>
                                </View>
                            )}
                            ListEmptyComponent={
                                <Text style={{
                                    fontSize: 16,
                                    textAlign: 'center',
                                    marginTop: 50,
                                    color: '#8e8e93',
                                }}>
                                    List is empty
                                </Text>
                            }
                        />
                    </Container>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    headerText:{
        textAlign: 'center',
        marginVertical: 10,
        fontSize: 20,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#424242'
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
    },
    listItem: {
        backgroundColor: '#f9f9f9',
        padding: 20,
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#722b48',
        marginVertical: 8,
    },
    listItemText: {
        fontSize: 16,
    },
    mainContainer: {
        padding: 5
    },
    flexContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        backgroundColor: "#fff",
        padding: 5,
        margin: 5,
        borderRadius: 8,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.9,
        shadowRadius: 10,
        // justifyContent:'center',
        alignItems: 'center',
        gap: 5,
    },
    card: {
        backgroundColor: '#2c2727',
        /**
         * Box-model
         * є можливість задавати: 
         *      height, minHeight, maxHeight
         *      width, minWidth, maxWidth
         * можна також задавати розмір у відсотках, але сам розмір треба вказувати як рядок: '100%'
         */
        width: 30,
        height: 50,
        borderRadius: 4
    },
    welcomeText: {
        margin: 5,
        padding: 5,
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        backgroundColor: '#91345B',
        color: 'white',
        borderRadius: 8
    },
    touchable: {
        backgroundColor: '#3b9b9b',
        padding: 5,
        marginTop: 5,
        marginBottom: 5,
        borderRadius: 4,
    },
    touchableText: {
        color: 'white',
        fontSize: 15,
        textTransform: 'uppercase',
        textAlign: 'center',
        fontWeight: 'bold'
    },
    pressableBase: {
        padding: 10,
        borderRadius: 8,
        alignItems: 'center'
    },
    pressableDefault: {
        backgroundColor: '#1a6e36'
    },
    pressablePressed: {
        backgroundColor: '#0e3f1e',
        transform: [{scale: 0.96}]
    }
})