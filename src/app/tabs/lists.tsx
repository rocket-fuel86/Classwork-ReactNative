import { useState } from "react"
import Container from "@/components/ui/container"
import { 
    StyleSheet, 
    View, 
    Text,
    SectionList,
    ScrollView,
    Image,
    FlatList,
    Button,
    TextInput,
    Pressable,
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"

import { Dropdown } from "react-native-element-dropdown"

import { Checkbox } from 'expo-checkbox'

interface Item {
    title: string,
    data: string[],
}

interface DropdownItem {
    label: string,
    value: string,
}

interface Character {
    id: string,
    name: string,
    className: string,
    strength: string,
    image: string,
}

interface CharacterSection {
    title: string,
    data: Character[],
}

export const images: string[] = [
    'https://www.kindpng.com/picc/m/612-6125670_sprite-warrior-clipart-png-download-warrior-sprite-png.png',
    'https://www.kindpng.com/picc/m/102-1023735_mage-2d-hd-png-download.png',
    'https://png.pngtree.com/png-clipart/20220707/ourmid/pngtree-shooting-archer-png-image_5764018.png',
    'https://static.vecteezy.com/system/resources/previews/054/084/002/non_2x/adorable-chibi-style-medieval-knight-with-sword-and-shield-illustration-free-vector.jpg',
]

export default function ListScreen() {
    const [characters, setCharacters] = useState<Character[]>([]);

    const characterSections: CharacterSection[] = [
        {
            title: "Warrior",
            data: characters.filter(item => item.className === "Warrior")
        },
        {
            title: "Mage",
            data: characters.filter(item => item.className === "Mage")
        },
        {
            title: "Archer",
            data: characters.filter(item => item.className === "Archer")
        },
        {
            title: "Knight",
            data: characters.filter(item => item.className === "Knight")
        }
    ]

    const [name, setName] = useState<string>('');
    const [className, setClassName] = useState<string>('');
    const [strength, setStrength] = useState<string>('');

    const [selectedImage, setSelectedImage] = useState<string>(images[0]);

    function addCharacter(): void {
        if (!name || !className || !strength) return;

        setCharacters(prev => [
            ...prev,
            {
                id: Date.now().toString(),
                name,
                className,
                strength,
                image: selectedImage,
            }
        ]);

        setName("");
        setClassName("");
        setStrength("");
    }

    const [checked, setChecked] = useState<boolean>(false)

    const [value, setValue] = useState<string | null>(null)
    const [isFocus, setIsFocus] = useState<boolean>(false)
    const dropdownData: DropdownItem[] = [
        {
            label: 'label 1',
            value: 'id 1',
        },
        {
            label: 'label 2',
            value: 'id 2',
        },
        {
            label: 'label 3',
            value: 'id 3',
        }
    ]

    const classData: DropdownItem[] = [
        {
            label: "Warrior",
            value: "Warrior",
        },
        {
            label: "Mage",
            value: "Mage",
        },
        {
            label: "Archer",
            value: "Archer",
        },
        {
            label: "Knight",
            value: "Knight",
        },
    ]

    const data: Item[] = [
        {
            title: 'Category 1',
            data: ['item 1', 'item 2', 'item 3', 'item 4']
        },
        {
            title: 'Category 2',
            data: ['item 1', 'item 2', 'item 3', 'item 4']
        },
        {
            title: 'Category 3',
            data: ['item 1', 'item 2', 'item 3', 'item 4']
        },
        {
            title: 'Category 4',
            data: ['item 1', 'item 2', 'item 3', 'item 4']
        },
    ]

    return (
        <SafeAreaView>
            <ScrollView>
                <Container>
                    <TextInput
                        placeholder="Name"
                        value={name}
                        onChangeText={setName}
                        style={styles.input}
                    />
                    <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderText}
                        selectedTextStyle={styles.selectedText}
                        data={classData}
                        labelField="label"
                        valueField="value"
                        placeholder="Select class"
                        value={className}
                        onChange={(item) => {
                            setClassName(item.value)
                        }}
                    />
                    <TextInput
                        placeholder="Strength"
                        value={strength}
                        keyboardType="numeric"
                        onChangeText={setStrength}
                        style={styles.input}
                    />
                    <Text>Choose image:</Text>
                    <View style={styles.images}>
                        {images.map((img, index) => (
                            <Pressable
                                key={index}
                                onPress={() => setSelectedImage(img)}
                            >
                                <Image
                                    source={{uri: img}}
                                    style={[
                                        styles.image,
                                        selectedImage === img && styles.selected,
                                    ]}
                                    resizeMode="contain"
                                />
                            </Pressable>
                        ))}
                    </View>
                    <Button
                        title="Add character"
                        onPress={addCharacter}
                    />
                    <SectionList
                        sections={characterSections}
                        scrollEnabled={false}
                        keyExtractor={(item) => item.id}
                        renderSectionHeader={({section}) => (
                            <Text style={styles.headerText}>
                                {section.title}
                            </Text>
                        )}
                        renderItem={({item}) => (
                            <View style={styles.card}>
                                <Image
                                    source={{uri: item.image}}
                                    style={styles.cardImage}
                                    resizeMode="contain"
                                />
                                <Text>Name: {item.name}</Text>
                                <Text>Class: {item.className}</Text>
                                <Text>Strength: {item.strength}</Text>
                            </View>
                        )}
                    />
                    {/* <FlatList
                        numColumns={2}
                        data={characters}
                        scrollEnabled={false}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.card}>
                                <Image
                                    source={{uri: item.image}}
                                    style={styles.cardImage}
                                    resizeMode="contain"
                                />
                                <Text>Name: {item.name}</Text>
                                <Text>Class: {item.className}</Text>
                                <Text>Strength: {item.strength}</Text>
                            </View>
                        )}
                    /> */}
                </Container>
                <Container>
                    <Image
                        source={{
                            uri: 'https://ih1.redbubble.net/image.4563444355.3716/bg,f8f8f8-flat,750x,075,f-pad,750x1000,f8f8f8.jpg'
                        }}
                        style={styles.webImage}
                        resizeMode="contain"
                    />
                </Container>
                <Container>
                    <View style={{
                        flex: 1,
                        flexDirection: 'row',
                        gap: 10,
                    }}>
                        <Checkbox
                            value={checked}
                            onValueChange={(value) => {
                                setChecked(value)
                                console.log(value)
                            }}
                            color={checked ? '#722b48' : undefined}
                        />
                        <Text style={styles.label}>I agree with terms: </Text>
                    </View>
                </Container>
                <Container>
                    <Text style={styles.label}>Select option: </Text>
                    <Dropdown
                        style={[styles.dropdown, isFocus && {
                            borderLeftColor: '#3d1324',
                            borderTopColor: '#3d1324',
                        }]}
                        placeholderStyle={styles.placeholderText}
                        selectedTextStyle={styles.selectedText}
                        placeholder={!isFocus ? 'Select item' : '...'}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        data={dropdownData}
                        labelField={'label'}
                        valueField={'value'}
                        value={value}
                        onChange={(item) => {
                            setValue(item.value)
                            console.log(item.value)
                            setIsFocus(false)
                        }}
                    />
                </Container>
                <Container>
                    <SectionList
                        sections={data}
                        scrollEnabled={false}
                        renderItem={({item}) => (
                            <View style={styles.itemRow}>
                                <Text style={styles.itemText}>{item}</Text>
                            </View>
                        )}
                        renderSectionHeader={({section: {title}}) => (
                            <View style={styles.headerRow}>
                                <Text style={styles.headerText}>{title}</Text>
                            </View>
                        )}
                        keyExtractor={(item, index) => item + index}
                    />
                </Container>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    cardImage: {
        width: 90,
        height: 90,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: "#aaa",
        padding: 10,
        marginBottom: 10,
        borderRadius: 8,
    },
    selected: {
        borderColor: "red",
    },
    card: {
        flex: 1,
        margin: 10,
        padding: 10,
        backgroundColor: "#fff",
        alignItems: "center",
        borderRadius: 10,
    },
    images: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 15,
    },
    image: {
        width: 70,
        height: 70,
        borderWidth: 2,
        borderColor: "transparent",
    },
    webImage: {
        width: '90%',
        height: 400,
    },
    dropdown: {
        borderWidth: 1,
        borderColor: "#aaa",
        padding: 10,
        marginBottom: 10,
        borderRadius: 8,
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
    },
    placeholderText: {
        fontSize: 16,
        color: '#999',
    },
    selectedText: {
        fontSize: 16,
    },
    itemRow: {
        backgroundColor: '#f9f9f9',
        padding: 20,
        marginBottom: 5,
        borderRadius: 10,
        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderLeftColor: '#722b48',
        borderTopColor: '#722b48',
    },
    itemText: {
        fontSize: 16,
    },
    headerRow: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        marginBottom: 10,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    }
})