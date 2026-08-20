import Container from "@/components/ui/container"
import { jsonApi } from "@/lib/json-api"
import { useState } from "react"
import { 
    ActivityIndicator, 
    Text, 
    Button, 
    StyleSheet,
    FlatList,
    View,
} from "react-native"
import { TextInput } from "react-native-gesture-handler"

interface Post {
    userId: number,
    id: number,
    title: string,
    body: string,
}

const RestScreen = () => {
    const [ posts, setPosts ] = useState<Post[]>([])

    const [userId, setUserId] = useState<string>('')
    const [id, setId] = useState<string>('')
    const [title, setTitle] = useState<string>('')
    const [body, setBody] = useState<string>('')

    const getPostsHandle = async () => {
        const res = await jsonApi.get('/posts?_limit=10')

        console.log('Status: ', res.status)
        console.log('Status: ', res.statusText)

        setPosts(res.data)

        // fetch('https://jsonplaceholder.typicode.com/posts')
        //     .then((response) => response.json())
        //     .then(setPosts)
        //     .catch(console.error)
    }

    const updatePostHandle = async () => {
        try {
            const post = {
                userId: Number(userId),
                id: Number(id),
                title,
                body,
            }

            const res = await jsonApi.post("/posts", post)

            console.log("Status:", res.status)
            console.log("Created post:", res.data)

            setPosts((prevPosts) => [...prevPosts, res.data])

            setUserId("")
            setId("")
            setTitle("")
            setBody("")
        } catch (error) {
            console.error(error)
        }
    }


    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Container>
                <TextInput 
                    placeholder="User id"
                    value={userId}
                    onChangeText={setUserId}
                />
                <TextInput 
                    placeholder="Id"
                    value={id}
                    onChangeText={setId}
                />
                <TextInput 
                    placeholder="Title"
                    value={title}
                    onChangeText={setTitle}
                />
                <TextInput 
                    placeholder="Body"
                    value={body}
                    onChangeText={setBody}
                    multiline
                />
            </Container>
            <Button title='Get posts' onPress={getPostsHandle} />
            <Button title='Update post' onPress={updatePostHandle} />
            <Container style={{height: 500}}>
                <FlatList
                    data={posts}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.listItem}>
                            <Text style={styles.listItemUserId}>User: {item.id}</Text>
                            <Text style={styles.listItemId}>PostId: {item.id}</Text>
                            <Text style={styles.listItemText}>{item.title}</Text>
                            <Text style={styles.listItemBody}>{item.body}</Text>
                        </View>
                    )}
                    ListEmptyComponent={<ActivityIndicator />}
                />
            </Container>
        </View>
    )
}

const styles = StyleSheet.create({
    listItem:{
        padding: 20,
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#940e30',
        marginVertical: 8
    },
    listItemId: {fontSize: 11},
    listItemUserId: {fontSize: 15, fontWeight: 'bold'},
    listItemText: {fontSize: 20, fontWeight: 'bold'},
    listItemBody: {fontSize: 17}
})

export default RestScreen