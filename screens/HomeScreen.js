import styles from "../styles/AuthStyle";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View, Modal, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useContext } from "react";
import { userContext } from "../context/userContext";
import { useState, useEffect } from 'react';
import { Image } from "react-native";
import { FlatList } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
    const { user, setUser, setListUser, listPost, setListPost, listComment, setListComment, addPost, loadPost, loadComment, addComment } = useContext(userContext);
    const [newpostContent, setNewpostContent] = useState("");
    const [newpostURL, setNewpostURL] = useState("");
    const [tempLink, setTempLink] = useState("");

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isCommentModalVisible, setIsCommentModalVisible] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);
    const [commentContent, setCommentContent] = useState("");
    //const [listComments, setListComments] = useState([]);
    // console.log("home" + listPost[0].time);

    const formatTime = (timestamp) => {
        if (!timestamp) return "Vừa xong";
        const postDate = new Date(timestamp).getTime();
        const now = Date.now();
        const diffInSeconds = Math.floor((now - postDate) / 1000);
        if (isNaN(diffInSeconds) || diffInSeconds < 0) return "Vừa xong";
        if (diffInSeconds < 60) return "Vừa xong";
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) return `${diffInMinutes} phút trước`;
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours} giờ trước`;
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays} ngày trước`;
        return new Date(timestamp).toLocaleDateString('vi-VN');
    };

    useEffect(() => {
        const fetchData = async () => {
            const result = await loadPost();
            // console.log("post", result);
            setListPost(result || []);
        };
        fetchData();
    }, []);

    const openCommentModal = async (post) => {
        setSelectedPost(post);
        //  console.log("comment", post.postId);
        try {
            console.log("comment", post.postId);
            const comments = await loadComment(post.postId);
            setListComment(comments || []);
            setIsCommentModalVisible(true);
        } catch (error) {
            console.log("Lỗi load comment: ", error);
        }
    };

    const handleSendComment = async () => {
        if (!commentContent || commentContent.trim() === "") {
            alert("Vui lòng nhập nội dung!");
            return;
        }
        const updateComment = {
            commentId: Date.now(),
            postId: selectedPost.postId,
            userId: user.userId,
            userName: user.name,
            userUrlAva: user.urlAva,
            content: commentContent,
            time: Date.now(),
        }
        setListComment([updateComment, ...listComment])
        try {
            await addComment(updateComment);
            //  alert("Post successfully");
            setCommentContent("");
        } catch (error) {
            alert("Comment failed!");
            console.log(error);
        }
        //alert("Posted");

    }

    const handlePost = async () => {
        if (!newpostContent || newpostContent.trim() === "") {
            alert("Vui lòng nhập nội dung!");
            return;
        }
        const updatePost = {
            postId: Date.now(),
            userId: user.userId,
            userName: user.name,
            userUrlAva: user.urlAva,
            content: newpostContent,
            time: Date.now(),
            urlImage: newpostURL
        }
        setListPost([updatePost, ...listPost])
        try {
            await addPost(updatePost);
            alert("Post successfully");
            setNewpostContent("");
            setNewpostURL("");
            setTempLink("");
            // navigation.navigate("Login Screen");
        } catch (error) {
            alert("Post failed!");
            console.log(error);
        }
        //alert("Posted");

    }

    const handleViewPost = ({ item }) => {
        return (
            <View style={{ flexDirection: 'column', margin: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={[styles.imageFrame, { width: 50, height: 50 }]}>
                        <Image
                            source={{ uri: item.userUrlAva }}
                            style={{ width: "100%", height: "100%" }} />
                    </View>
                    <View style={{ flexDirection: 'column', padding: 10 }}>
                        <Text style={{ fontSize: 18, fontWeight: '600' }}>
                            {item.userName}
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
                    {item.urlImage && item.urlImage !== "" ? (
                        <Image source={{ uri: item.urlImage }}
                            style={styles.imagePost} />
                    ) : null}
                </View>
                <View style={{ marginTop: 10, marginHorizontal: 5, flexDirection: 'row' }}>
                    <TouchableOpacity onPress={() => { openCommentModal(item) }}>
                        <Ionicons name="chatbubble" size={24} color="gray" />
                    </TouchableOpacity>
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
                        onChangeText={(text) => setNewpostContent(text)}
                        value={newpostContent}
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

                    <Pressable
                        onPress={() => setIsModalVisible(true)}
                        style={{
                            position: 'absolute',
                            left: 15,
                            bottom: 15,
                            zIndex: 1
                        }}>
                        <View style={[styles.imageFrame, { width: 50, height: 50 }]}>
                            <Image
                                source={require("../assets/image.png")}
                                style={{ width: "80%", height: "80%" }} />
                        </View>
                    </Pressable>
                </View>
                <View style={styles.componentHome}>
                    <FlatList
                        data={listPost}
                        keyExtractor={(item) => item.postId} renderItem={handleViewPost}
                        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20, color: 'gray' }}>Chưa có bài đăng nào.</Text>} />

                </View>
            </View>

            <Modal visible={isModalVisible}
                transparent={true}
                animation="slide"
                onRequestClose={() => setIsModalVisible(false)}>
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.1)', justifyContent: 'center', alignItems: 'center', }}>
                    <View style={styles.modalContent}>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>URL Image</Text>
                        <TextInput
                            style={[styles.textInput, { width: '100%', marginBottom: 20, borderWidth: 1, borderColor: '#ddd' }]}
                            placeholder="Dán link ảnh tại đây..."
                            value={tempLink}
                            onChangeText={(text) => setTempLink(text)}
                            autoFocus={true}
                        />
                        <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'flex-end' }}>
                            <Pressable
                                onPress={() => {
                                    setIsModalVisible(false);
                                    setTempLink("");
                                }}
                                style={[styles.pressable, { backgroundColor: '#bbb', width: 80 }]}>
                                <Text style={[styles.textPressable, { fontSize: 17, color: 'black' }]}>Hủy</Text>
                            </Pressable>

                            <Pressable
                                onPress={() => {
                                    if (tempLink.trim() !== "") {
                                        setNewpostURL(tempLink);
                                        setIsModalVisible(false);
                                    } else {
                                        alert("Vui lòng nhập link!");
                                    }
                                }}
                                style={[styles.pressable, { width: 100 }]}
                            >
                                <Text style={[styles.textPressable, { fontSize: 17 }]}>Xác nhận</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal
                visible={isCommentModalVisible}
                animationType="slide"
                onRequestClose={() => setIsCommentModalVisible(false)}>
                <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <TouchableOpacity onPress={() => setIsCommentModalVisible(false)}>
                            <Ionicons name="arrow-back" size={28} color="black" />
                        </TouchableOpacity>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginLeft: 20 }}>Bình luận</Text>
                    </View>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        style={{ flex: 1 }}>
                        <FlatList
                            data={listComment}
                            keyExtractor={(item) => item.commentId.toString()}
                            ListHeaderComponent={() => (
                                selectedPost && (
                                    <View style={{ padding: 15, backgroundColor: '#f9f9f9', marginBottom: 10 }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Image source={{ uri: selectedPost.userUrlAva }} style={{ width: 40, height: 40, borderRadius: 20 }} />
                                            <Text style={{ fontWeight: 'bold', marginLeft: 10 }}>{selectedPost.userName}</Text>
                                        </View>
                                        <Text style={{ marginTop: 10, fontSize: 16 }}>{selectedPost.content}</Text>
                                        {selectedPost.urlImage ? (
                                            <Image source={{ uri: selectedPost.urlImage }} style={{ width: '100%', height: 200, borderRadius: 10, marginTop: 10 }} />
                                        ) : null}
                                    </View>
                                )
                            )}
                            renderItem={({ item }) => (
                                <View style={{ flexDirection: 'row', padding: 15 }}>
                                    <Image source={{ uri: item.userUrlAva }} style={{ width: 35, height: 35, borderRadius: 18 }} />
                                    <View style={{ backgroundColor: '#f0f2f5', padding: 10, borderRadius: 15, marginLeft: 10, flex: 1 }}>
                                        <Text style={{ fontWeight: 'bold' }}>{item.userName}</Text>
                                        <Text>{item.content}</Text>
                                    </View>
                                </View>
                            )}
                            ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20, color: 'gray' }}>Chưa có bình luận nào.</Text>}
                        />
                        <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10, borderTopWidth: 1, borderTopColor: '#eee', backgroundColor: 'white' }}>
                            <Image source={{ uri: user.urlAva }} style={{ width: 35, height: 35, borderRadius: 18 }} />
                            <TextInput
                                style={{ flex: 1, backgroundColor: '#f0f2f5', borderRadius: 20, paddingHorizontal: 15, marginHorizontal: 10, height: 40 }}
                                placeholder="Viết bình luận công khai..."
                                value={commentContent}
                                onChangeText={setCommentContent}
                                multiline
                            />
                            <TouchableOpacity onPress={handleSendComment}>
                                <Ionicons name="send" size={24} color={commentContent ? "#007AFF" : "gray"} />
                            </TouchableOpacity>
                        </View>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </Modal>
        </View>



    )

}
