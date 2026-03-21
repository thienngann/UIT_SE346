import { useContext } from "react";
import { userContext } from "../context/userContext";
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { Image } from "react-native";
import styles from "../styles/AuthStyle";

export default function ProfileScreen({ navigation, route }) {

    // const { user } = route.params;
    const { user, setUser, setListUser } = useContext(userContext);

    const [name, setName] = useState(user.name);
    const [avaURL, setavaURL] = useState(user.avaURL);
    const [address, setAddress] = useState(user.address);
    const [description, setDescription] = useState(user.description);

    const handleSave = () => {
        const updateUser = {
            ...user,
            name: name,
            avaURL: avaURL,
            address: address,
            description: description
        };
        setUser(updateUser);
        setListUser(prev => prev.map(u => u.email === user.email ? updateUser : u));
        alert("Saved");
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
                            source={{ uri: avaURL }}
                            style={{ width: "100%", height: "100%" }} />
                    </View>
                </View>


                <View style={styles.containerChild}>
                    <Text style={styles.text}> Username</Text>
                    <TextInput
                        style={styles.textInput}
                        value={user.name}
                        onChangeText={(text) => setName(text)} />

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
                        value={avaURL}
                        onChangeText={(text) => setavaURL(text)} />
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
