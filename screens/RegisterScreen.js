import { Keyboard } from 'react-native';
import styles from "../styles/AuthStyle";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useContext } from "react";
import { userContext } from "../context/userContext";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cfpassword, setCfpassword] = useState("");

    const { listUser, setListUser, addUser } = useContext(userContext);

    const posts = [
        {
            id: "1",
            content: "Hôm nay trời đẹp, chỉ muốn ra ngoài đi dạo một chút.",
            time: Date.now() - (23 * 60 * 60 * 1000),
            image: "https://statics.vinpearl.com/duong-phan-dinh-phung-1_1681545640.jpg"
        },
        {
            id: "2",
            content: "Một ly cà phê buổi sáng giúp bắt đầu ngày mới thật tỉnh táo.",
            time: Date.now() - (12 * 60 * 60 * 1000),
            image: "https://i.pinimg.com/736x/26/57/7b/26577b171b59542426a9126518f2377d.jpg"
        },
        {
            id: "3",
            content: "Đôi khi nghỉ ngơi một chút lại giúp làm việc hiệu quả hơn.",
            time: Date.now() - (36 * 60 * 1000),
            image: "https://i.pinimg.com/736x/2e/21/c2/2e21c2f89135226bc19f9ec6dbb11b41.jpg"
        },
        {
            id: "4",
            content: "Một ngày bình thường nhưng vẫn có nhiều điều đáng trân trọng.",
            time: Date.now() - (5 * 1000),
            image: "https://i.pinimg.com/736x/59/3e/be/593ebe84ecd9b4b27d53fed8f96102ee.jpg"
        },
        {
            id: "5",
            content: "Nghe một bài nhạc yêu thích cũng đủ làm tâm trạng tốt hơn.",
            time: Date.now() - (3 * 24 * 60 * 60 * 1000),
            image: "https://i.pinimg.com/736x/53/bf/91/53bf91bb36315f791b264402fb0f03a8.jpg"
        },
    ]

    const handleRegister = async () => {
        if (!name || !email || !password || !cfpassword) {
            alert("Please fill all fields");
            return;
        }

        if (cfpassword !== password) {
            alert("Passwords do not match");
            return;
        }
        if (listUser.find(u => u.email === email)) {
            alert("Available gmail");
            return;
        }
        const user = {
            name: name,
            email: email,
            password: password,
            address: "",
            urlAva: "https://hinhnenpowerpoint.app/wp-content/uploads/2025/07/avatar-con-gian-cute.jpg",
            description: "",
            //  posts: posts
        };

        try {
            await addUser(user);
            alert("Register Successfully");
            console.log(user);
            navigation.navigate("Login Screen");
        } catch (error) {
            alert("Registration failed!");
            console.log(error);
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
