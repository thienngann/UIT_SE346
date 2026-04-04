import styles from "../styles/AuthStyle";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { useContext } from "react";
import { userContext } from "../context/userContext";
import { useState, useEffect } from 'react';
import { Image } from "react-native";
import { FlatList } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
    const { user, setUser, getPost, createPost, deletePost } = useContext(userContext);
    const [newpostDescription, setNewPostDescription] = useState("");
    const [newpostTitle, setNewPostTitle] = useState("");

    const [listPost, setListPost] = useState([]);

    const fetchPost = async () => {
        try {
            const result = await getPost();
            if (result.success) {
                setListPost(result.data);
            } else {
                alert("getPost failed");
            }
        } catch (error) {
            console.error("Lỗi fetch:", error);
        }
    };
    useEffect(() => {
        fetchPost();
    }, []);

    const handlePost = async () => {
        if (!newpostTitle || newpostTitle.trim() === "") {
            alert("Vui lòng nhập title!");
            return;
        }
        if (!newpostDescription || newpostDescription.trim() === "") {
            alert("Vui lòng nhập nội dung!");
            return;
        }
        //   console.log(user.email);
        const updatePost = {
            title: newpostTitle,
            description: newpostDescription,
            creator_email: user.email,
        }

        try {
            const result = await createPost(updatePost).data;
            console.log("new list post", newListPost);
            if (result.success) {
                setListPost((prevList) => [result.data, ...prevList]);
                alert("Post successfully");                     
                setNewPostTitle("");
                setNewPostDescription("");
            }     
        } catch (error) {
            alert("Post failed!");
            console.log(error);
        }
    };
    const handleDelete = async (postDeleted) => {
        console.log("????");
        Alert.alert(
            "Xác nhận",
            "Bạn có chắc chắn muốn xóa bài viết này không?",
            [
                { text: "Hủy", style: "cancel" },
                {
                    text: "Xóa",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const result = await deletePost(postDeleted.id, postDeleted.creator_email);
                            if (result.success) {
                                setListPost(prev => prev.filter(p => p.id !== postDeleted.id));
                                alert("Đã xóa bài viết!");
                            }
                        } catch (error) {
                            console.error("Lỗi xóa bài:", error);
                            alert("Không thể xóa bài viết này.");
                        }
                    }
                }
            ]);

    };

    const handleViewPost = ({ item }) => {
        return (
            <View style={{ flexDirection: 'column', margin: 10 }}>
                <View style={{ flexDirection: 'row' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                        <View style={[styles.imageFrame, { width: 50, height: 50 }]}>
                            <Image
                                source={{ uri: "https://i.pinimg.com/736x/6f/12/65/6f1265dd6c5354e48446cf2fc7e48800.jpg" }}
                            style={{ width: "100%", height: "100%" }} />
                        </View>
                        <View style={{ flexDirection: 'column', padding: 10 }}>
                            <Text style={{ fontSize: 18, fontWeight: '600' }}>
                                {item.creator_name}
                            </Text>
                            <Text>
                                {item.created_at}
                            </Text>
                        </View>
                    </View>
                    <Pressable
                        onPress={() => handleDelete(item)}
                        style={{ padding: 10 }}>
                        <Text style={{ color: 'red', fontWeight: 'bold' }}>Xóa</Text>
                    </Pressable>

                </View>
                <View style={{ rowGap: 10 }}>
                    <Text style={{ fontSize: 20, marginTop: 5 }}>
                        {item.title}
                    </Text>
                    <Text style={{ fontSize: 16 }}>
                        {item.description}
                    </Text>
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
                            height: 50,
                            backgroundColor: 'white',
                            borderWidth: 0,
                            marginBottom: 10
                        }]}
                        onChangeText={(text) => setNewPostTitle(text)}
                        value={newpostTitle}
                        placeholder="Enter title..."
                    />
                    <TextInput
                        style={[styles.textInput, {
                            height: 150,
                            textAlignVertical: "top",
                            backgroundColor: 'white',
                            borderWidth: 0
                        }]}
                        onChangeText={(text) => setNewPostDescription(text)}
                        value={newpostDescription}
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
                        data={listPost}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={handleViewPost}
                        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20, color: 'gray' }}>Chưa có bài đăng nào.</Text>} />
                </View>
            </View>
        </View>
    )
}
