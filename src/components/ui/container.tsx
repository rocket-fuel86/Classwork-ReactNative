import { PropsWithChildren } from "react"
import { 
    StyleSheet, 
    View, 
    StyleProp,
    ViewStyle,
} from "react-native"

export default function Container({ children, style = {} }: PropsWithChildren & {style? : StyleProp<ViewStyle>}) {
    return (
        <View style={ [ styles.containerBase, style ] }>
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    containerBase: {
        backgroundColor: "#fff",
        padding: 5,
        margin: 5,
        borderRadius: 8,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.9,
        shadowRadius: 10,
    },
})