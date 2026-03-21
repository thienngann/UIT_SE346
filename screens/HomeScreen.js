import styles from "../styles/AuthStyle";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useContext } from "react";
import { userContext } from "../context/userContext";
import { useState } from 'react';
import { Image } from "react-native";
import { FlatList } from "react-native";

export default function HomeScreen({ navigation }) {
    const { user, setUser, setListUser } = useContext(userContext);
    const [newpost, setNewpost] = useState("");

    const convertTimeToMinutes = (time) => {
        const number = parseInt(time);
        if (time.includes("giây")) return number / 60;
        if (time.includes("phút")) return number;
        if (time.includes("giờ")) return number * 60;
        if (time.includes("ngày")) return number * 1440;
        return 0;
    };
    const formatTime = (timestamp) => {
        const diffInSeconds = Math.floor((Date.now() - timestamp) / 1000);
        if (diffInSeconds < 60) return "Vừa xong";
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) return `${diffInMinutes} phút trước`;
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours} giờ trước`;
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays} ngày trước`;
    };

    const sortPosts = [...user.posts].sort(
        (a, b) => b.time - a.time
    );

    const handlePost = () => {
        if (newpost.trim() === "") {
            alert("Vui lòng nhập nội dung!");
            return;
        }

        const postData = {
            id: Date.now().toString(),
            content: newpost,
            time: Date.now(),
            image: ""
        }

        const updateUser = {
            ...user,
            posts: [postData, ...user.posts]
        };
        setUser(updateUser);
        setListUser(prev => prev.map(u => u.email === user.email ? updateUser : u));
        alert("Posted");
        setNewpost("");
    }

    const handleViewPost = ({ item }) => {
        return (
            <View style={{ flexDirection: 'column', margin: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={[styles.imageFrame, { width: 50, height: 50 }]}>
                        <Image
                            source={{ uri: user.avaURL }}
                            style={{ width: "100%", height: "100%" }} />
                    </View>
                    <View style={{ flexDirection: 'column', padding: 10 }}>
                        <Text style={{ fontSize: 18, fontWeight: '600' }}>
                            {user.name}
                        </Text>
                        <Text>
                            {formatTime(item.time)}
                        </Text>
                    </View>
                </View>
                <View style={{ rowGap: 10 }}>
                    <Text style={{ fontSize: 20, marginTop: 5 }}>
                        {item.content}
                    </Text>
                    {item.image && item.image !== "" ? (
                        <Image source={{ uri: item.image }} style={styles.imagePost} />
                    ) : null}
                </View>
            </View>
        );
    }



    return (
        <View style={{ flex: 1, marginBottom: 35, marginTop: 44 }}>
            <View style={styles.container}>
                <View style={styles.headerHome}>
                    <Pressable onPress={() => navigation.openDrawer()}>
                        <View style={styles.imageFrame}>
                            <Image
                                source={require("../assets/menu.png")}
                                style={{ width: "60%", height: "60%" }} />
                        </View>
                    </Pressable>
                    <Text style={{ margin: 10, fontSize: 25, fontWeight: '600' }}>
                        {user.name}
                    </Text>
                </View>
                <View style={{
                    backgroundColor: 'white',
                    borderRadius: 10,
                    padding: 10,
                    marginHorizontal: 0,
                    position: 'relative',
                    borderBottomWidth: 1,
                    borderBottomColor: '#eee'
                }}>
                    <TextInput
                        style={[styles.textInput, {
                            height: 150,
                            textAlignVertical: "top",
                            backgroundColor: 'white',
                            borderWidth: 0
                        }]}
                        onChangeText={(text) => setNewpost(text)}
                        value={newpost}
                        placeholder="What are you thinking???"
                        multiline
                    />
                    <Pressable
                        onPress={handlePost}
                        style={{
                            position: 'absolute',
                            right: 15,
                            bottom: 15,
                            zIndex: 1
                        }}>
                        <View style={[styles.imageFrame, { width: 50, height: 50 }]}>
                            <Image
                                source={require("../assets/post.png")}
                                style={{ width: "80%", height: "80%" }} />
                        </View>
                    </Pressable>
                </View>
                <View style={styles.componentHome}>
                    <FlatList
                        data={sortPosts}
                        keyExtractor={(item) => item.id}
                        renderItem={handleViewPost} />
                </View>
            </View>
        </View>

    )

}
