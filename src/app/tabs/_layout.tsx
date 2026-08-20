import Entypo from '@react-native-vector-icons/entypo';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import MaterialDesign from '@react-native-vector-icons/material-design-icons';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "expo-router/drawer";
import { ActivityIndicator, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useAuth } from '../../context/AuthContext';
import { Redirect } from 'expo-router';

const DrawerContent = (props: DrawerContentComponentProps)=>{
    return (
        <View style={{flex:1, marginTop: 60, marginBottom: 60, padding: 5}}>
            <DrawerContentScrollView {...props} contentContainerStyle={{paddingTop:0}}>
                <DrawerItemList{...props}/>
            </DrawerContentScrollView>
            <Text>React Native Lessons</Text>
            <Text>2026</Text>
            <Text></Text>
        </View>
    )
}

const TabLayout = () => {
    const {token, isLoading} = useAuth()
    
    if (isLoading) {
        return (
            <View>
                <ActivityIndicator/>
            </View>
        )
    }

    if (!token) {
        return <Redirect href={'/auth/login'}/>
    }
    
    return (
        <SafeAreaProvider>
        <GestureHandlerRootView style={{flex: 1}}>
            <Drawer
            drawerContent={(props)=><DrawerContent {...props}/>}
            screenOptions={{
                swipeEnabled: true,
                swipeEdgeWidth: 100,
                headerShown: true,
                drawerStyle:{
                    width: '70%',
                },
            }}
            >
                <Drawer.Screen
                    name="index"
                    options={{
                        drawerLabelStyle:{
                            borderRadius: 0
                        },
                        drawerLabel:'Home',
                        drawerIcon: ({color, size})=> <Entypo name="home" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="lists"
                    options={{
                        drawerLabel:'Lists',
                        drawerIcon: ({color, size})=> <FontAwesome name="list" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="media"
                    options={{
                        drawerLabel:'Media',
                        drawerIcon: ({color, size})=> <MaterialDesign name="multimedia" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="animation"
                    options={{
                        drawerLabel:'Animation',
                        drawerIcon: ({color, size})=> <MaterialDesign name="animation" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="dimensions"
                    options={{
                        drawerLabel:'Dimensions',
                        drawerIcon: ({color, size})=> <MaterialDesign name="screen-rotation" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="keyboard"
                    options={{
                        drawerLabel:'Keyboard',
                        drawerIcon: ({color, size})=> <Entypo name="keyboard" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="contacts"
                    options={{
                        drawerLabel:'Contacts',
                        drawerIcon: ({color, size})=> <MaterialDesign name="contacts" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="avatar"
                    options={{
                        drawerLabel:'Avatar',
                        drawerIcon: ({color, size})=> <FontAwesome name="file-image-o" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="windstyles"
                    options={{
                        drawerLabel:'Tailwind',
                        drawerIcon: ({color, size})=> <MaterialDesign name="tailwind" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="notifications"
                    options={{
                        drawerLabel:'Notifications',
                        drawerIcon: ({color, size})=> <MaterialIcons name="notifications" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="storage"
                    options={{
                        drawerLabel:'Storage',
                        drawerIcon: ({color, size})=> <MaterialIcons name="storage" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="database"
                    options={{
                        drawerLabel:'Database',
                        drawerIcon: ({color, size})=> <MaterialDesign name="database" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="rest"
                    options={{
                        drawerLabel:'Rest API',
                        drawerIcon: ({color, size})=> <MaterialDesign name="api" size={size} color={color} />
                    }}
                />
                <Drawer.Screen
                    name="profile"
                    options={{
                        drawerLabel:'Profile',
                        drawerIcon: ({color, size})=> <Ionicons name="person" size={size} color={color} />
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
        </SafeAreaProvider>
        // <Tabs screenOptions={{
        //     tabBarActiveTintColor: '#91345b',
        //     headerStyle: {
        //         backgroundColor: '#f3f3f3'
        //     }
        // }}>
        //     <Tabs.Screen name="index"
        //         options={{
        //             title: 'Home',
        //             tabBarIcon: ({ color }) => <Entypo name="home" size={24} color={color} />
        //         }}
        //     />
        //     <Tabs.Screen name="lists"
        //         options={{
        //             title: 'Lists',
        //             tabBarIcon: ({ color }) => <FontAwesome name="list" size={24} color={color} />
        //         }}
        //     />
        //     <Tabs.Screen name="media"
        //         options={{
        //             title: 'Media',
        //             tabBarIcon: ({ color }) => <MaterialDesign name="multimedia" size={24} color={color} />
        //         }}
        //     />
        //     <Tabs.Screen name="animation"
        //         options={{
        //             title: 'Animation',
        //             tabBarIcon: ({ color }) => <MaterialDesign name="animation" size={24} color={color} />
        //         }}
        //     />
        // </Tabs>
    )
}


export default TabLayout;