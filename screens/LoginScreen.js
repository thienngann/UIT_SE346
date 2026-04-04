import { useNavigation } from '@react-navigation/native';
import styles from "../styles/AuthStyle";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useContext } from "react";
import { userContext } from "../context/userContext";

export default function LoginScreen({ navigation }) {

    const { setUser, login, user } = useContext(userContext);
    const [emailInput, setEmailInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");

    const handleLogin = async () => {
        if (!emailInput || !passwordInput) {
            alert("Please fill all fields");
            return;
        }
        const userData = {
            email: emailInput,
            password: passwordInput
        };
        const result = await login(userData);
        if (result.success) {
            const loggedInUser = {
                email: emailInput,
                name: result.data.name,
            };
            setUser(loggedInUser); 
            alert("Login Success!");
            console.log(result);
        }
        else {
            alert("Login failed");
        }
    }

    return (
        <View style={{ flex: 1, justifyContent: 'center' }}>
            <View style={styles.container}>
                <Text style={styles.textTitle}> LOGIN </Text>

                <View style={styles.containerChild}>
                    <Text style={styles.text}> Email </Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="test@gmail.com"
                        onChangeText={(text) => setEmailInput(text)} />
                </View>
                <View style={styles.containerChild}>
                    <Text style={styles.text}> Password </Text>
                    <TextInput
                        style={styles.textInput}
                        onChangeText={(text) => setPasswordInput(text)}
                        secureTextEntry={true} />
                    <Text style={{ fontStyle: 'italic', marginVertical: 10 }}> Forgot password? </Text>
                </View>

                <View style={{
                    flexDirection: 'row', justifyContent: 'center', gap: 40
                }}>
                    <Pressable
                        style={styles.pressable}
                        onPress={handleLogin}>
                        <Text style={styles.textPressable}>
                            Sign in
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[styles.pressable, { backgroundColor: '#333' }]}
                        onPress={() => navigation.navigate("Register Screen")}>
                        <Text style={styles.textPressable}>
                            Register
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View >
    )
}



