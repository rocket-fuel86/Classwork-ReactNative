import Entypo from '@react-native-vector-icons/entypo';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import MaterialDesign from '@react-native-vector-icons/material-design-icons';
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "expo-router/drawer";
import { Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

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
    return (
         <SafeAreaProvider>
        <GestureHandlerRootView style={{flex: 1}}>
            <Drawer
            drawerContent={(props)=><DrawerContent {...props}/>}
            screenOptions={{
                swipeEnabled: true,
                swipeEdgeWidth: 100,
                headerShown: false,
                drawerStyle:{
                    backgroundColor: '#fff',
                    width: '60%',
                    // borderWidth: 0,
                    borderColor: "#1f1f1f",
                    borderRadius: 0,
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                    padding: 0,
                    margin: 0
                },
                drawerActiveTintColor: '#4b182d',
                drawerActiveBackgroundColor: '#f19ec2',
                drawerItemStyle:{
                    borderRadius: 0,
                    margin: 0
                }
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