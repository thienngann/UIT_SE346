import { useContext } from "react";
import { userContext } from "../context/userContext";
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { Image } from "react-native";
import styles from "../styles/AuthStyle";

export default function ProfileScreen({ navigation, route }) {

    const { user, setUser } = useContext(userContext);
    const [name, setName] = useState(user.name);
    const [urlAva, setUrlAva] = useState(user.urlAva);
    const [address, setAddress] = useState(user.address);
    const [description, setDescription] = useState(user.description);

    // console.log(user.name);
    const handleSave = async () => {
        const userData = {
            ...user,
            name: name,
            urlAva: urlAva,
            address: address,
            description: description
        };

      /*  try {
           await updateUser(userData);
            await updatePost(userData);
            setUser(userData);
            setListPost(prev => prev.map(p => p.userId === user.userId ? { ...p, userUrlAva: userData.urlAva } : p));
            setListUser(prev => prev.map(u => u.email === user.email ? userData : u));
            alert("Save successfully");
        } catch (error) {
            console.error("Lỗi khi lưu:", error);
            alert("Save failed");
        }*/
    }

    return (
        <View style={{ flex: 1, marginBottom: 35 }} >
            <View style={styles.container}>
                <View style={[styles.containerChild, {
                    flexDirection: "row",
                    columnGap: 10,
                    alignItems: "center",
                    marginTop: 10
                }]}>
                    <Text style={[styles.textTitle, { fontSize: 25 }]}>
                        {user.name}
                    </Text>

                    <View style={[styles.imageFrame, { width: 100, height: 100 }]}>
                        <Image
                            source={{ uri: "https://i.pinimg.com/736x/6f/12/65/6f1265dd6c5354e48446cf2fc7e48800.jpg" }}
                            style={{ width: "100%", height: "100%" }} />
                    </View>
                </View>


                <View style={styles.containerChild}>
                    <Text style={styles.text}> Username</Text>
                    <TextInput
                        style={styles.textInput}
                        value={user.name}
                        onChangeText={(text) => setName(text)}
                        editable={false} />

                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}> Email </Text>
                    <TextInput
                        style={styles.textInput}
                        value={user.email}
                        editable={false} />
                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}>Address </Text>
                    <TextInput
                        style={styles.textInput}
                        value={address}
                        onChangeText={(text) => setAddress(text)} />
                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}>Avatar URL </Text>
                    <TextInput
                        style={styles.textInput}
                        value={urlAva}
                        onChangeText={(text) => setUrlAva(text)} />
                </View>

                <View style={styles.containerChild}>
                    <Text style={styles.text}>Description </Text>
                    <TextInput
                        style={[styles.textInput, { height: 150, textAlignVertical: "top" }]}
                        value={description}
                        onChangeText={(text) => setDescription(text)} />
                </View>

                <View style={[styles.containerChild, {
                    marginTop: 20, gap: 40,
                    alignItems: 'center', justifyContent: 'center',
                }]} >
                    <Pressable
                        style={styles.pressable}
                        onPress={handleSave}>
                        <Text style={styles.textPressable}>
                            Save
                        </Text>
                    </Pressable>

                </View>
            </View>
        </ View>

    )
}
