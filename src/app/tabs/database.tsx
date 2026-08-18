import {
    View,
    Text, 
    StyleSheet,
    TextInput,
    Button,
    FlatList,
    Switch,
} from 'react-native'

import { dbManager, Product } from '@/lib/db'
import { useState, useEffect, } from 'react'
import Container from '@/components/ui/container'
import { SafeAreaView } from 'react-native-safe-area-context'

const DatabaseScreen = () => {
    const [ title, setTitle ] = useState<string>('')
    const [ price, setPrice ] = useState<string>('')
    const [ showDeleted, setShowDeleted ] = useState<boolean>(false)
    const [initialized, setInitialized] = useState(false)
    const [editingId, setEditingId] = useState<string | null>(null)

    const [ products, setProducts ] = useState<Product[]>([])

    useEffect(() => {
        const setup = async () => {
            await dbManager.init()
            setInitialized(true)
        }
        setup()
    }, [])

    useEffect(() => {
        if (!initialized) return
        loadProducts()
    }, [showDeleted, initialized])

    const loadProducts = async () => {
        const list = await dbManager.getAllProducts(showDeleted)
        setProducts(list)
    }

    const addProduct = async () => {
        if (!title.trim() || !price.trim()) return

        await dbManager.addProduct(
            title.trim(),
            Number(price)
        )

        setTitle('')
        setPrice('')

        await loadProducts()
    }

    const startEdit = (product: Product) => {
        setEditingId(product.id)
        setTitle(product.title)
        setPrice(String(product.price))
    }

    const cancelEdit = () => {
        setEditingId(null)
        setTitle('')
        setPrice('')
    }

    const updateProduct = async () => {
        if (!editingId || !title.trim() || !price.trim()) return

        await dbManager.updateProduct(
            editingId,
            title.trim(),
            Number(price)
        )

        cancelEdit()
        await loadProducts()
    }

    const deleteProduct = async (id: string) => {
        await dbManager.deleteProduct(id)
        await loadProducts()
    }

    const restoreProduct = async (id: string) => {
        await dbManager.restoreProduct(id)
        await loadProducts()
    }

    return (
        <SafeAreaView>
            <Container>
                <TextInput
                    placeholder="Title"
                    value={title}
                    onChangeText={setTitle}
                />

                <TextInput
                    placeholder="Price"
                    value={price}
                    onChangeText={setPrice}
                    keyboardType="numeric"
                />

                {editingId ? (
                    <>
                        <Button
                            title="Save changes"
                            onPress={updateProduct}
                        />

                        <Button
                            title="Cancel"
                            onPress={cancelEdit}
                        />
                    </>
                ) : (
                    <Button
                        title="Create product"
                        onPress={addProduct}
                    />
                )}
            </Container>
            <Container style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text>Show deleted items</Text>
                <Switch
                    value={showDeleted}
                    onValueChange={setShowDeleted}
                />
            </Container>
            <Container style={{ padding: 20, height: '70%' }}>
                {/* <Button title='Add products' onPress={addProduct}/> */}
                <FlatList
                    data={products}
                    keyExtractor={ (item) => item.id }
                    renderItem={({ item }) => (
                        <View style={styles.listItem}>
                            <Text style={styles.listItemId}>{item.id}</Text>
                            <Text style={styles.listItemText}>{item.title}</Text>
                            <Text style={styles.listItemPrice}>{item.price}</Text>
                            <Text>{new Date(item.created_at).toDateString()}</Text>
                            {item.deleted_at === null ? (
                                <>
                                    <Button
                                        title="Edit"
                                        onPress={() => startEdit(item)}
                                    />

                                    <Button
                                        title="Delete"
                                        onPress={() => deleteProduct(item.id)}
                                    />
                                </>
                            ) : (
                                <Button
                                    title="Restore"
                                    onPress={() => restoreProduct(item.id)}
                                />
                            )}
                        </View>
                    )}
                    ListEmptyComponent={
                        <Text style={{
                            textAlign: 'center',
                            marginTop: 50,
                            color: '#999',
                            fontSize: 16
                        }}>No products</Text>
                    }
                />
            </Container>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    listItem: {
        padding: 20,
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#1212',
    },
    listItemId: { fontSize: 11 },
    listItemText: { fontSize: 20, fontWeight: 'bold' },
    listItemPrice: { fontSize: 17, fontWeight: 'bold', color: 'lightgreen' }
})

export default DatabaseScreen