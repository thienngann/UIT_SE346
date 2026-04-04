import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import styles from "../styles/AuthStyle";
import { useContext, useEffect, useState } from "react";
import { userContext } from "../context/userContext";
import { FlatList } from 'react-native-gesture-handler';


export default function SettingsScreen({ navigation }) {
    const { setUser } = useContext(userContext);

    return (
        <View style={{ flex: 1, flexDirection: 'column', margin: 10, justifyContent: 'center', alignItems: 'center' }}>

            <Pressable
                style={[styles.pressable, { backgroundColor: 'green', padding: 15, borderRadius: 10 }]}
                onPress={() => setUser(null)} 
            >
                <Text style={styles.textPressable}>
                    Logout
                </Text>
            </Pressable>
        </View>

    );
}