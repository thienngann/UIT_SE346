import { Keyboard } from 'react-native';
import styles from "../styles/AuthStyle";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useContext } from "react";
import { userContext } from "../context/userContext";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../api/api';

export default function RegisterScreen({ navigation }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cfpassword, setCfpassword] = useState("");
    const { user, register } = useContext(userContext);


    const handleRegister = async () => {
        if (!name || !email || !password || !cfpassword) {
            alert("Please fill all fields");
            return;
        }

        if (cfpassword !== password) {
            alert("Passwords do not match");
            return;
        }

        const userData = {
            name: name,
            email: email,
            password: password,           
            description: "",
        };

        const result = await register(userData);
        if (result.success) {
            alert("Register Successfully");
            console.log(result);
                navigation.navigate("Login Screen");
            }
        else {
            alert("Register failed");
        }

    };
    return (
        <View style={{ flex: 1, justifyContent: 'center' }} >
            <View style={styles.container}>
                <Text style={styles.textTitle}> REGISTER </Text>

                <View style={styles.containerChild}>
                    <Text style={styles.text}> Name</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="test"
                        onChangeText={(text) => setName(text)} />
                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}> Email </Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="test@gmail.com"
                        onChangeText={(text) => setEmail(text)} />
                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}> Password </Text>
                    <TextInput
                        style={styles.textInput}
                        secureTextEntry={true}
                        onChangeText={(text) => setPassword(text)} />
                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}>Confirm Password </Text>
                    <TextInput
                        style={styles.textInput}
                        secureTextEntry={true}
                        onChangeText={(text) => setCfpassword(text)} />
                </View>

                <View style={{
                    marginTop: 20, gap: 40,
                    flexDirection: 'row', justifyContent: 'center'
                }} >
                    <Pressable
                        style={styles.pressable}
                        onPress={() => {
                            handleRegister();
                            Keyboard.dismiss();
                        }
                        }>
                        <Text style={styles.textPressable}>
                            Register
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[styles.pressable, { backgroundColor: '#333' }]}
                        onPress={() => navigation.navigate("Login Screen")}>
                        <Text style={styles.textPressable} >
                            Sign in
                        </Text>
                    </Pressable>
                </View>
            </View>
        </ View >
    )
}
