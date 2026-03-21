import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import styles from "../styles/AuthStyle";
import { useContext } from "react";
import { userContext } from "../context/userContext";

export default function SettingsScreen({ navigation }) {

    const { setUser } = useContext(userContext);

    return (
        <View style={{ flex: 1, flexDirection: 'column', margin: 10, justifyContent: 'center', alignItems: 'center' }}>

            <Pressable
                style={[styles.pressable, { backgroundColor: 'green', padding: 15, borderRadius: 10 }]}
                onPress={() => setUser(null)} // Khi setUser(null), App.js sẽ tự nhảy về Login
            >
                <Text style={styles.textPressable}>
                    Logout
                </Text>
            </Pressable>
        </View>
    );
}